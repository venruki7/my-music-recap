import {
    Activity,
    Clock3,
    Disc3,
    Music2,
    ArrowUpRight,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

export default function Overview() {
    const { user } = useAuth();

    const firstName = user?.email?.split("@")[0] ?? "Listener";

    return (
        <div className="mx-auto max-w-7xl px-6 py-8 sm:px-10 lg:px-14 lg:py-12">
            <header className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-7">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                        Your listening space
                    </p>

                    <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                        Overview
                    </h1>
                </div>

                <div className="flex items-center gap-2 rounded-full border border-border px-3 py-2 text-xs text-muted">
                    <span className="h-2 w-2 rounded-full bg-accent" />
                    Account active
                </div>
            </header>

            <section className="py-12 sm:py-16">
                <p className="text-sm text-muted">
                    WELCOME BACK, {firstName.toUpperCase()}
                </p>

                <h2 className="mt-4 max-w-3xl text-4xl font-bold leading-[1.12] tracking-tight sm:text-6xl">
                    Your music has a{" "}
                    <span className="text-accent">story.</span>
                </h2>

                <p className="mt-6 max-w-xl text-sm leading-7 text-muted">
                    Semua aktivitas musik kamu akan dikumpulkan di satu
                    tempat. Hubungkan platform musik untuk mulai mengenali
                    kebiasaan mendengarkanmu.
                </p>
            </section>

            <section className="border-y border-border">
                <div className="grid grid-cols-1 divide-y divide-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                    <div className="py-7 sm:pr-6">
                        <div className="flex items-center gap-2 text-xs text-muted">
                            <Activity size={15} />
                            TOTAL LISTENS
                        </div>

                        <p className="mt-4 text-4xl font-bold tracking-tight">
                            --
                        </p>

                        <p className="mt-2 text-xs text-muted">
                            Waiting for music data
                        </p>
                    </div>

                    <div className="py-7 sm:px-6">
                        <div className="flex items-center gap-2 text-xs text-muted">
                            <Clock3 size={15} />
                            LISTENING TIME
                        </div>

                        <p className="mt-4 text-4xl font-bold tracking-tight">
                            --
                        </p>

                        <p className="mt-2 text-xs text-muted">
                            Total listening duration
                        </p>
                    </div>

                    <div className="py-7 sm:pl-6">
                        <div className="flex items-center gap-2 text-xs text-muted">
                            <Disc3 size={15} />
                            TRACKS DISCOVERED
                        </div>

                        <p className="mt-4 text-4xl font-bold tracking-tight">
                            --
                        </p>

                        <p className="mt-2 text-xs text-muted">
                            Unique tracks in your library
                        </p>
                    </div>
                </div>
            </section>

            <section className="py-12">
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                            Get started
                        </p>

                        <h3 className="mt-2 text-2xl font-bold">
                            Connect your music.
                        </h3>

                        <p className="mt-2 max-w-lg text-sm leading-6 text-muted">
                            Hubungkan akun musik untuk mulai mengumpulkan
                            data dan melihat statistik personal.
                        </p>
                    </div>

                    <span className="text-xs text-muted">
                        0 of 2 platforms connected
                    </span>
                </div>

                <div className="mt-8 grid gap-4 md:grid-cols-2">
                    <div className="rounded-xl border border-border bg-surface p-6 transition hover:border-[#1DB954]/40">
                        <div className="flex items-center justify-between">
                            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#1DB954]/10 text-[#1DB954]">
                                <Music2 size={22} />
                            </div>

                            <span className="text-[10px] font-semibold uppercase tracking-wider text-muted">
                                Not connected
                            </span>
                        </div>

                        <h4 className="mt-6 text-lg font-bold">Spotify</h4>

                        <p className="mt-2 text-sm leading-6 text-muted">
                            Import your listening activity and discover
                            your most played tracks.
                        </p>

                        <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-xs text-muted">
                            <span>Integration coming soon</span>
                            <ArrowUpRight size={15} />
                        </div>
                    </div>

                    <div className="rounded-xl border border-border bg-surface p-6 transition hover:border-red-500/40">
                        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-red-500/10 text-red-400">
                            <Music2 size={22} />
                        </div>

                        <div className="mt-6 flex items-center justify-between">
                            <h4 className="text-lg font-bold">YouTube Music</h4>
                            <span className="text-[10px] font-semibold uppercase tracking-wider text-muted">
                                Not connected
                            </span>
                        </div>

                        <p className="mt-2 text-sm leading-6 text-muted">
                            Bring your listening history into one
                            personal music archive.
                        </p>

                        <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-xs text-muted">
                            <span>Import feature coming soon</span>
                            <ArrowUpRight size={15} />
                        </div>
                    </div>
                </div>
            </section>

            <footer className="border-t border-border py-6 text-xs text-muted">
                MusicRecap © 2026. Your music, your history.
            </footer>
        </div>
    );
}
