import { useState } from "react";
import { motion } from "framer-motion";
import { Music2, CheckCircle2, Loader2, ExternalLink } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/contexts/AuthContext";

export default function Accounts() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [connected, setConnected] = useState(false);

  const connectSpotify = async () => {
    setLoading(true);
    setError("");

    try {
      if (!user) {
        throw new Error("Silakan login terlebih dahulu.");
      }

      const { data, error: functionError } =
        await supabase.functions.invoke("spotify-auth-start", {
          body: {},
        });

      if (functionError) {
        throw functionError;
      }

      if (!data?.url) {
        throw new Error("URL autentikasi Spotify tidak ditemukan.");
      }

      window.location.href = data.url;
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Gagal menghubungkan akun Spotify.",
      );
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <p className="text-sm font-medium text-[#D6FF3F]">
          CONNECTIONS
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-white">
          Connected Accounts
        </h1>
        <p className="mt-2 text-sm text-zinc-400">
          Hubungkan layanan musik untuk mulai mengumpulkan statistik
          mendengarkan musikmu.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-white/10 bg-[#191A1F] p-6 sm:p-8"
      >
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1DB954]/10 text-[#1DB954]">
              <Music2 size={28} />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-white">
                Spotify
              </h2>
              <p className="mt-1 text-sm text-zinc-400">
                Import listening history dan statistik musik.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-zinc-400">
            <span className="h-2 w-2 rounded-full bg-zinc-500" />
            Belum terhubung
          </div>
        </div>

        <div className="my-6 border-t border-white/10" />

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-white">
              Hubungkan akun Spotify
            </p>
            <p className="mt-1 text-xs text-zinc-500">
              Kamu akan diarahkan ke halaman resmi Spotify.
            </p>
          </div>

          <button
            onClick={connectSpotify}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#D6FF3F] px-5 py-3 text-sm font-semibold text-black transition hover:bg-[#c5ef32] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <Loader2 size={17} className="animate-spin" />
            ) : (
              <ExternalLink size={17} />
            )}
            Connect Spotify
          </button>
        </div>

        {error && (
          <div className="mt-5 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
            {error}
          </div>
        )}
      </motion.div>

      <div className="rounded-2xl border border-white/10 bg-[#191A1F] p-6">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 text-[#D6FF3F]" size={20} />
          <div>
            <h3 className="text-sm font-semibold text-white">
              Data dan privasi
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-zinc-400">
              Music Recap menggunakan izin Spotify untuk membaca profil,
              riwayat pemutaran terbaru, dan lagu teratas. Akses ini
              digunakan untuk menghasilkan statistik musik pribadi.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
