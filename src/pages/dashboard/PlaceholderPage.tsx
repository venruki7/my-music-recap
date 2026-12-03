import { Construction } from "lucide-react";

interface PlaceholderPageProps {
    title: string;
    description: string;
}

export default function PlaceholderPage({
    title,
    description,
}: PlaceholderPageProps) {
    return (
        <div className="mx-auto max-w-7xl px-6 py-8 sm:px-10 lg:px-14 lg:py-12">
            <header className="border-b border-border pb-7">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                    MusicRecap workspace
                </p>

                <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                    {title}
                </h1>
            </header>

            <section className="flex min-h-[55vh] flex-col items-center justify-center py-16 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-border bg-surface text-accent">
                    <Construction size={25} strokeWidth={1.7} />
                </div>

                <h2 className="mt-6 text-xl font-bold">
                    Under development
                </h2>

                <p className="mt-3 max-w-md text-sm leading-7 text-muted">
                    {description}
                </p>

                <span className="mt-6 rounded-full border border-border px-4 py-2 text-[10px] font-semibold uppercase tracking-wider text-muted">
                    Coming soon
                </span>
            </section>
        </div>
    );
}
