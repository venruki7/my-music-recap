import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import AuthLayout from "@/components/layout/AuthLayout";

export default function Login() {
    const { signIn } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError("");
        setLoading(true);

        try {
            await signIn(email, password);
            navigate("/dashboard", { replace: true });
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Gagal masuk. Silakan coba lagi.",
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout
            eyebrow="Welcome back"
            title="Good to have you back."
            description="Masuk ke akun kamu dan lanjutkan perjalanan musikmu."
        >
            <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                    <label className="mb-2 block text-sm font-medium text-foreground">
                        Email address
                    </label>

                    <input
                        type="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="you@example.com"
                        autoComplete="email"
                        required
                        className="w-full rounded-lg border border-border bg-surface px-4 py-3.5 text-sm text-foreground outline-none transition placeholder:text-zinc-600 focus:border-accent"
                    />
                </div>

                <div>
                    <div className="mb-2 flex items-center justify-between">
                        <label className="text-sm font-medium text-foreground">
                            Password
                        </label>

                        <Link
                            to="/forgot-password"
                            className="text-xs font-medium text-accent transition hover:text-accent-dark"
                        >
                            Forgot password?
                        </Link>
                    </div>

                    <div className="relative">
                        <input
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            placeholder="Enter your password"
                            autoComplete="current-password"
                            required
                            className="w-full rounded-lg border border-border bg-surface px-4 py-3.5 pr-12 text-sm text-foreground outline-none transition placeholder:text-zinc-600 focus:border-accent"
                        />

                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted transition hover:text-white"
                            aria-label={showPassword ? "Hide password" : "Show password"}
                        >
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>
                </div>

                {error && (
                    <p className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                        {error}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3.5 text-sm font-bold text-background transition hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {loading ? "Signing in..." : "Sign in"}
                    {!loading && <ArrowRight size={17} />}
                </button>
            </form>

            <div className="my-8 border-t border-border" />

            <p className="text-center text-sm text-muted">
                New to MusicRecap?{" "}
                <Link
                    to="/register"
                    className="font-semibold text-accent transition hover:text-accent-dark"
                >
                    Create an account
                </Link>
            </p>
        </AuthLayout>
    );
}
