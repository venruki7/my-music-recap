import { supabase } from "@/lib/supabase";

export interface ConnectedAccount {
  id: string;
  provider: "spotify" | "youtube_music";
  display_name: string | null;
  avatar_url: string | null;
  connected_at: string;
  last_synced_at: string | null;
}

export interface ListeningEntry {
  id: string;
  played_at: string;
  ms_played: number;
  provider: "spotify" | "youtube_music";
  tracks: {
    title: string;
    artist_names: string[];
    album_image_url: string | null;
  } | null;
}

export interface DashboardData {
  totalPlays: number;
  connectedAccounts: ConnectedAccount[];
  recentTracks: ListeningEntry[];
}

export async function getDashboardData(userId: string): Promise<DashboardData> {
  const historyCount = await supabase
    .from("listening_history")
    .select("id", { count: "exact" })
    .eq("user_id", userId)
    .limit(1);

  if (historyCount.error) {
    console.error("LISTENING HISTORY ERROR:", {
      message: historyCount.error.message,
      code: historyCount.error.code,
      details: historyCount.error.details,
      hint: historyCount.error.hint,
      status: historyCount.status,
      statusText: historyCount.statusText,
      error: historyCount.error,
    });

    throw new Error(
      `Listening History Count: ${historyCount.error.message || JSON.stringify(historyCount.error) || "Unknown error"} (HTTP ${historyCount.status})`,
    );
  }

  const accountsResult = await supabase
    .from("connected_accounts")
    .select(
      "id, provider, display_name, avatar_url, connected_at, last_synced_at",
    )
    .eq("user_id", userId);

  if (accountsResult.error) {
    throw new Error(`Connected Accounts: ${accountsResult.error.message}`);
  }

  const historyResult = await supabase
    .from("listening_history")
    .select(
      `
      id,
      played_at,
      ms_played,
      provider,
      tracks (
        title,
        artist_names,
        album_image_url
      )
    `,
    )
    .eq("user_id", userId)
    .order("played_at", { ascending: false })
    .limit(5);

  if (historyResult.error) {
    throw new Error(`Recent Listening History: ${historyResult.error.message}`);
  }

  return {
    totalPlays: historyCount.count ?? 0,
    connectedAccounts: (accountsResult.data ?? []) as ConnectedAccount[],
    recentTracks: (historyResult.data ?? []) as unknown as ListeningEntry[],
  };
}
