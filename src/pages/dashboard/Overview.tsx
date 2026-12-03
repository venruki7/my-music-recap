import { useEffect, useState } from "react";
import {
  Activity,
  Clock3,
  Disc3,
  Music2,
  ArrowUpRight,
  RefreshCw,
} from "lucide-react";

import { useAuth } from "@/contexts/AuthContext";
import { getDashboardData, type DashboardData } from "@/lib/dashboard";

const emptyData: DashboardData = {
  totalPlays: 0,
  connectedAccounts: [],
  recentTracks: [],
};

export default function Overview() {
  const { user } = useAuth();

  const [data, setData] = useState<DashboardData>(emptyData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const userId = user?.id;

    if (typeof userId !== "string" || userId.length === 0) {
      setLoading(false);
      return;
    }

    const authenticatedUserId: string = userId;
    let active = true;

    async function loadDashboard() {
      try {
        setLoading(true);
        setError("");

        const result = await getDashboardData(authenticatedUserId);

        if (active) {
          setData(result);
        }
      } catch (err) {
        console.error("Dashboard error:", err);

        if (active) {
          const errorMessage =
            err instanceof Error
              ? err.message
              : typeof err === "object" && err !== null && "message" in err
                ? String(err.message)
                : "Terjadi kesalahan yang tidak diketahui.";

          setError(errorMessage);
        }
      }
    }

    loadDashboard();

    return () => {
      active = false;
    };
  }, [user?.id]);

  const spotify = data.connectedAccounts.find(
    (account) => account.provider === "spotify",
  );

  const youtube = data.connectedAccounts.find(
    (account) => account.provider === "youtube_music",
  );

  const firstName =
    user?.user_metadata?.display_name ||
    user?.email?.split("@")[0] ||
    "Listener";

  return (
    <div className="space-y-8">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Your listening space
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Welcome back, {firstName}.
          </h1>

          <p className="mt-2 text-sm text-muted">
            Semua perjalanan musikmu dimulai dari sini.
          </p>
        </div>

        <button
          onClick={() => window.location.reload()}
          className="inline-flex items-center gap-2 self-start rounded-xl border border-border px-4 py-2.5 text-sm text-foreground transition hover:bg-surface-light sm:self-auto"
        >
          <RefreshCw size={15} />
          Refresh data
        </button>
      </section>

      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {error}
        </div>
      )}

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <div className="rounded-2xl border border-border bg-surface p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted">Total Plays</span>
            <Activity className="text-accent" size={19} />
          </div>

          <p className="mt-5 text-3xl font-bold text-foreground">
            {loading ? "..." : data.totalPlays.toLocaleString("id-ID")}
          </p>

          <p className="mt-1 text-xs text-muted">
            Total riwayat pemutaran tersimpan
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted">Connected Services</span>
            <Disc3 className="text-accent" size={19} />
          </div>

          <p className="mt-5 text-3xl font-bold text-foreground">
            {loading ? "..." : data.connectedAccounts.length}
          </p>

          <p className="mt-1 text-xs text-muted">
            Layanan musik yang terhubung
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted">Recent Activity</span>
            <Clock3 className="text-accent" size={19} />
          </div>

          <p className="mt-5 text-3xl font-bold text-foreground">
            {loading ? "..." : data.recentTracks.length}
          </p>

          <p className="mt-1 text-xs text-muted">
            Data pemutaran terbaru yang ditampilkan
          </p>
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-foreground">
              Connected platforms
            </h2>
            <p className="mt-1 text-sm text-muted">
              Kelola sumber data musikmu.
            </p>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <PlatformCard
            name="Spotify"
            description="Sinkronkan riwayat dan statistik musik Spotify."
            connected={Boolean(spotify)}
            accountName={spotify?.display_name}
          />

          <PlatformCard
            name="YouTube Music"
            description="Impor riwayat mendengarkan dari YouTube Music."
            connected={Boolean(youtube)}
            accountName={youtube?.display_name}
          />
        </div>
      </section>

      <section>
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-foreground">
            Recently played
          </h2>
          <p className="mt-1 text-sm text-muted">
            Lagu-lagu yang terakhir kamu dengarkan.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-border bg-surface">
          {loading ? (
            <div className="p-8 text-center text-sm text-muted">
              Memuat riwayat musik...
            </div>
          ) : data.recentTracks.length > 0 ? (
            <div className="divide-y divide-border">
              {data.recentTracks.map((entry, index) => (
                <div
                  key={entry.id}
                  className="flex items-center gap-4 px-5 py-4"
                >
                  <span className="w-5 text-sm text-muted">{index + 1}</span>

                  {entry.tracks?.album_image_url ? (
                    <img
                      src={entry.tracks.album_image_url}
                      alt=""
                      className="h-11 w-11 rounded-lg object-cover"
                    />
                  ) : (
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-surface-light">
                      <Music2 size={19} className="text-muted" />
                    </div>
                  )}

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-foreground">
                      {entry.tracks?.title ?? "Unknown track"}
                    </p>

                    <p className="mt-1 truncate text-xs text-muted">
                      {entry.tracks?.artist_names?.join(", ") ||
                        "Unknown artist"}
                    </p>
                  </div>

                  <span className="hidden text-xs text-muted sm:block">
                    {new Date(entry.played_at).toLocaleString("id-ID", {
                      day: "2-digit",
                      month: "short",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center px-6 py-12 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-surface-light">
                <Music2 size={25} className="text-accent" />
              </div>

              <h3 className="font-semibold text-foreground">
                Belum ada riwayat musik
              </h3>

              <p className="mt-2 max-w-sm text-sm text-muted">
                Hubungkan layanan musik atau impor riwayat mendengarkan untuk
                mulai mengisi dashboard ini.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function PlatformCard({
  name,
  description,
  connected,
  accountName,
}: {
  name: string;
  description: string;
  connected: boolean;
  accountName?: string | null;
}) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-semibold text-foreground">{name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {description}
          </p>
        </div>

        <span
          className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${
            connected
              ? "bg-accent/10 text-accent"
              : "bg-surface-light text-muted"
          }`}
        >
          {connected ? "Connected" : "Not connected"}
        </span>
      </div>

      {connected && (
        <p className="mt-4 text-xs text-muted">
          Akun: {accountName || "Terhubung"}
        </p>
      )}

      <div className="mt-5 flex items-center gap-2 text-xs text-muted">
        <ArrowUpRight size={14} />
        {connected
          ? "Akun berhasil terdaftar"
          : "Integrasi akan tersedia pada tahap berikutnya"}
      </div>
    </div>
  );
}
