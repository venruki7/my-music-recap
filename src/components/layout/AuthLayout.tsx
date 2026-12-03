import type { ReactNode } from "react";
import { AudioLines, Disc3 } from "lucide-react";
import { Link } from "react-router-dom";

interface AuthLayoutProps {
    children: ReactNode;
    eyebrow: string;
    title: string;
    description: string;
}

export default function AuthLayout({
    children,
    eyebrow,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <main className="min-h-screen bg-background lg:grid lg:grid-cols-[1fr_0.9fr]">
            {/* Left panel */}
            <section className="relative hidden min-h-screen overflow-hidden border-r border-border p-12 lg:flex lg:flex-col lg:justify-between xl:p-16">
                <Link to="/" className="flex w-fit items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-background">
                        <AudioLines size={22} strokeWidth={2.5} />
                    </div>

                    <span className="text-xl font-bold tracking-tight">
                        musicrecap<span className="text-accent">.</span>
                    </span>
                </Link>

                <div className="relative z-10 max-w-xl">
                    <p className="mb-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                        <span className="h-2 w-2 rounded-full bg-accent" />
                        Your personal music archive
                    </p>

                    <h1 className="text-5xl font-bold leading-[1.08] tracking-tight xl:text-7xl">
                        Every song
                        <br />
                        tells a <span className="text-accent">story.</span>
                    </h1>

                    <p className="mt-8 max-w-md text-base leading-8 text-muted">
                        Discover your listening habits, revisit your
                        favorite tracks, and understand the music
                        that defines you.
                    </p>

                    <div className="mt-14 flex items-center gap-5 border-t border-border pt-7">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-surface-light">
                            <Disc3 size={23} className="text-accent" />
                        </div>

                        <div>
                            <p className="text-sm font-semibold">
                                Your music. Your history.
                            </p>
                            <p className="mt-1 text-xs text-muted">
                                One place for every listening moment.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-between text-xs text-muted">
                    <span>MusicRecap © 2026</span>
                    <span>Made for music listeners.</span>
                </div>

                {/* Decorative artwork */}
                <div className="pointer-events-none absolute -bottom-40 -right-32 h-[460px] w-[460px] rounded-full border border-accent/10" />
                <div className="pointer-events-none absolute -bottom-24 -right-16 h-[330px] w-[330px] rounded-full border border-accent/10" />
                <div className="pointer-events-none absolute bottom-10 right-20 h-3 w-3 rounded-full bg-accent/70" />
            </section>

            {/* Right panel */}
            <section className="flex min-h-screen flex-col px-6 py-8 sm:px-12 lg:justify-center lg:px-16 xl:px-24">
                <Link to="/" className="mb-12 flex items-center gap-3 lg:hidden">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-background">
                        <AudioLines size={20} />
                    </div>

                    <span className="text-lg font-bold">
                        musicrecap<span className="text-accent">.</span>
                    </span>
                </Link>

                <div className="mx-auto w-full max-w-md">
                    <div className="mb-9">
                        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                            {eyebrow}
                        </p>

                        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                            {title}
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-muted">
                            {description}
                        </p>
                    </div>

                    {children}
                </div>

                <p className="mt-auto pt-12 text-center text-xs text-muted lg:hidden">
                    MusicRecap © 2026
                </p>
            </section>
        </main>
    );
}
