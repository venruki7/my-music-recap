import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Mail } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import AuthLayout from "@/components/layout/AuthLayout";

export default function ForgotPassword() {
    const { resetPassword } = useAuth();

    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError("");
        setSuccess("");
        setLoading(true);

        try {
            await resetPassword(email);

            setSuccess(
                "Jika email terdaftar, tautan pemulihan akan dikirim ke alamat tersebut.",
            );
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Gagal mengirim email pemulihan.",
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout
            eyebrow="Account recovery"
            title="Forgot your password?"
            description="Tidak masalah. Masukkan email akun kamu untuk menerima tautan pemulihan."
        >
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-surface-light text-accent">
                <Mail size={22} />
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                    <label className="mb-2 block text-sm font-medium">
                        Email address
                    </label>

                    <input
                        type="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="you@example.com"
                        autoComplete="email"
                        required
                        className="w-full rounded-lg border border-border bg-surface px-4 py-3.5 text-sm outline-none transition placeholder:text-zinc-600 focus:border-accent"
                    />
                </div>

                {error && (
                    <p className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                        {error}
                    </p>
                )}

                {success && (
                    <p className="rounded-lg border border-accent/20 bg-accent/5 px-4 py-3 text-sm text-accent">
                        {success}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3.5 text-sm font-bold text-background transition hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {loading ? "Sending..." : "Send recovery link"}
                    {!loading && <ArrowRight size={17} />}
                </button>
            </form>

            <Link
                to="/login"
                className="mt-8 flex items-center justify-center gap-2 text-sm text-muted transition hover:text-accent"
            >
                <ArrowLeft size={16} />
                Back to sign in
            </Link>
        </AuthLayout>
    );
}
