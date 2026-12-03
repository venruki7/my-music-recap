import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import AuthLayout from "@/components/layout/AuthLayout";

export default function Register() {
    const { signUp } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError("");
        setSuccess("");

        if (password.length < 6) {
            setError("Password minimal 6 karakter.");
            return;
        }

        if (password !== confirmPassword) {
            setError("Konfirmasi password tidak cocok.");
            return;
        }

        setLoading(true);

        try {
            await signUp(email, password);

            setSuccess(
                "Pendaftaran berhasil. Periksa email kamu untuk melakukan verifikasi akun.",
            );

            setEmail("");
            setPassword("");
            setConfirmPassword("");
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Pendaftaran gagal. Silakan coba lagi.",
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout
            eyebrow="Get started"
            title="Make your music count."
            description="Buat akun dan mulai dokumentasikan perjalanan musik kamu."
        >
            <form onSubmit={handleSubmit} className="space-y-4">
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

                <div>
                    <label className="mb-2 block text-sm font-medium">
                        Password
                    </label>

                    <div className="relative">
                        <input
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            placeholder="Minimum 6 characters"
                            autoComplete="new-password"
                            required
                            className="w-full rounded-lg border border-border bg-surface px-4 py-3.5 pr-12 text-sm outline-none transition placeholder:text-zinc-600 focus:border-accent"
                        />

                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-white"
                            aria-label={showPassword ? "Hide password" : "Show password"}
                        >
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium">
                        Confirm password
                    </label>

                    <input
                        type="password"
                        value={confirmPassword}
                        onChange={(event) => setConfirmPassword(event.target.value)}
                        placeholder="Repeat your password"
                        autoComplete="new-password"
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
                    {loading ? "Creating account..." : "Create account"}
                    {!loading && <ArrowRight size={17} />}
                </button>
            </form>

            <div className="my-7 border-t border-border" />

            <p className="text-center text-sm text-muted">
                Already have an account?{" "}
                <Link
                    to="/login"
                    className="font-semibold text-accent transition hover:text-accent-dark"
                >
                    Sign in
                </Link>
            </p>
        </AuthLayout>
    );
}
