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
  // 1. Periksa jumlah riwayat pemutaran
  const historyCount = await supabase
    .from("listening_history")
    .select("id", { count: "exact", head: true })
    .eq("user_id", userId);

  console.log("History Count Diagnostics:", {
    data: historyCount.data,
    count: historyCount.count,
    error: historyCount.error,
    errorMessage: historyCount.error?.message,
    errorCode: historyCount.error?.code,
    errorDetails: historyCount.error?.details,
    errorHint: historyCount.error?.hint,
    status: historyCount.status,
    statusText: historyCount.statusText,
  });

  if (historyCount.error) {
    throw new Error(
      `Listening History Count: ${
        historyCount.error.message || "Supabase query failed"
      }`,
    );
  }

  // 2. Ambil akun yang terhubung
  const accountsResult = await supabase
    .from("connected_accounts")
    .select(
      "id, provider, display_name, avatar_url, connected_at, last_synced_at",
    )
    .eq("user_id", userId);

  if (accountsResult.error) {
    throw new Error(`Connected Accounts: ${accountsResult.error.message}`);
  }

  // 3. Ambil riwayat pemutaran terbaru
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
