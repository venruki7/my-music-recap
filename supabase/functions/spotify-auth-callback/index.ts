import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "http://127.0.0.1:5173",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function response(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...corsHeaders,
      "Content-Type": "application/json",
    },
  });
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return response({ error: "Method not allowed" }, 405);
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    const clientId = Deno.env.get("SPOTIFY_CLIENT_ID");
    const clientSecret = Deno.env.get("SPOTIFY_CLIENT_SECRET");
    const redirectUri = Deno.env.get("SPOTIFY_REDIRECT_URI");

    if (
      !supabaseUrl ||
      !anonKey ||
      !serviceRoleKey ||
      !clientId ||
      !clientSecret ||
      !redirectUri
    ) {
      throw new Error("Konfigurasi Supabase atau Spotify belum lengkap.");
    }

    const authorization = req.headers.get("Authorization");

    if (!authorization) {
      return response({ error: "Unauthorized" }, 401);
    }

    const supabaseUser = createClient(supabaseUrl, anonKey, {
      global: {
        headers: { Authorization: authorization },
      },
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });

    const {
      data: { user },
      error: userError,
    } = await supabaseUser.auth.getUser();

    if (userError || !user) {
      return response({ error: "Sesi pengguna tidak valid." }, 401);
    }

    const body = await req.json();
    const { code, state } = body;

    if (
      typeof code !== "string" ||
      typeof state !== "string" ||
      !code ||
      !state
    ) {
      return response(
        { error: "Authorization code atau state tidak valid." },
        400,
      );
    }

    const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });

    const { data: stateData, error: stateError } = await supabaseAdmin
      .from("spotify_oauth_states")
      .select("state, user_id, expires_at")
      .eq("state", state)
      .eq("user_id", user.id)
      .maybeSingle();

    if (
      stateError ||
      !stateData ||
      new Date(stateData.expires_at).getTime() < Date.now()
    ) {
      return response(
        { error: "OAuth state tidak valid atau sudah kedaluwarsa." },
        400,
      );
    }

    const { error: deleteStateError } = await supabaseAdmin
      .from("spotify_oauth_states")
      .delete()
      .eq("state", state)
      .eq("user_id", user.id);

    if (deleteStateError) {
      throw deleteStateError;
    }

    const basicAuth = btoa(`${clientId}:${clientSecret}`);

    const tokenResponse = await fetch(
      "https://accounts.spotify.com/api/token",
      {
        method: "POST",
        headers: {
          Authorization: `Basic ${basicAuth}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          grant_type: "authorization_code",
          code,
          redirect_uri: redirectUri,
        }),
      },
    );

    const tokenData = await tokenResponse.json();

    if (!tokenResponse.ok) {
      throw new Error(
        tokenData.error_description || "Gagal mendapatkan token Spotify.",
      );
    }

    const profileResponse = await fetch(
      "https://api.spotify.com/v1/me",
      {
        headers: {
          Authorization: `Bearer ${tokenData.access_token}`,
        },
      },
    );

    const profile = await profileResponse.json();

    if (!profileResponse.ok) {
      throw new Error("Gagal mengambil profil Spotify.");
    }

    const { data: oldToken } = await supabaseAdmin
      .from("spotify_tokens")
      .select("refresh_token")
      .eq("user_id", user.id)
      .maybeSingle();

    const refreshToken =
      tokenData.refresh_token || oldToken?.refresh_token;

    if (!refreshToken) {
      throw new Error("Refresh token Spotify tidak tersedia.");
    }

    const expiresAt = new Date(
      Date.now() + tokenData.expires_in * 1000,
    ).toISOString();

    const { error: accountError } = await supabaseAdmin
      .from("connected_accounts")
      .upsert(
        {
          user_id: user.id,
          provider: "spotify",
          provider_user_id: profile.id,
          display_name: profile.display_name || profile.id,
          avatar_url: profile.images?.[0]?.url || null,
          connected_at: new Date().toISOString(),
        },
        { onConflict: "user_id,provider" },
      );

    if (accountError) {
      throw accountError;
    }

    const { error: tokenError } = await supabaseAdmin
      .from("spotify_tokens")
      .upsert(
        {
          user_id: user.id,
          access_token: tokenData.access_token,
          refresh_token: refreshToken,
          token_type: tokenData.token_type || "Bearer",
          scope: tokenData.scope || "",
          expires_at: expiresAt,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "user_id" },
      );

    if (tokenError) {
      throw tokenError;
    }

    return response({
      success: true,
      account: {
        display_name: profile.display_name || profile.id,
        avatar_url: profile.images?.[0]?.url || null,
      },
    });
  } catch (error) {
    console.error("Spotify callback error:", error);

    return response(
      {
        error:
          error instanceof Error
            ? error.message
            : "Terjadi kesalahan saat menghubungkan Spotify.",
      },
      500,
    );
  }
});
