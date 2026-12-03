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
    const redirectUri = Deno.env.get("SPOTIFY_REDIRECT_URI");

    if (
      !supabaseUrl ||
      !anonKey ||
      !serviceRoleKey ||
      !clientId ||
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

    const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });

    const state = crypto.randomUUID();

    const { error: insertError } = await supabaseAdmin
      .from("spotify_oauth_states")
      .insert({
        state,
        user_id: user.id,
        expires_at: new Date(
          Date.now() + 10 * 60 * 1000,
        ).toISOString(),
      });

    if (insertError) {
      throw insertError;
    }

    const scopes = [
      "user-read-private",
      "user-read-email",
      "user-read-recently-played",
      "user-top-read",
    ].join(" ");

    const authUrl = new URL(
      "https://accounts.spotify.com/authorize",
    );

    authUrl.search = new URLSearchParams({
      client_id: clientId,
      response_type: "code",
      redirect_uri: redirectUri,
      state,
      scope: scopes,
    }).toString();

    return response({
      authorizationUrl: authUrl.toString(),
    });
  } catch (error) {
    console.error("Spotify auth start error:", error);

    return response(
      {
        error:
          error instanceof Error
            ? error.message
            : "Gagal memulai autentikasi Spotify.",
      },
      500,
    );
  }
});
