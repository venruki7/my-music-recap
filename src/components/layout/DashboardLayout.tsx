import { useState } from "react";
import {
    Activity,
    AudioLines,
    CalendarDays,
    ChartNoAxesCombined,
    ChevronDown,
    Disc3,
    History,
    LayoutDashboard,
    LogOut,
    Menu,
    Music2,
    Settings,
    Sparkles,
    Users,
    X,
} from "lucide-react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

const navigation = [
    {
        label: "OVERVIEW",
        items: [
            { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
            { name: "Listening History", path: "/history", icon: History },
            { name: "Top Tracks", path: "/top-tracks", icon: Music2 },
            { name: "Top Artists", path: "/top-artists", icon: Users },
        ],
    },
    {
        label: "DISCOVER",
        items: [
            { name: "Statistics", path: "/statistics", icon: ChartNoAxesCombined },
            { name: "Listening Calendar", path: "/calendar", icon: CalendarDays },
            { name: "Music Personality", path: "/personality", icon: Sparkles },
            { name: "My Recap", path: "/recap", icon: Disc3 },
        ],
    },
    {
        label: "ACCOUNT",
        items: [
            { name: "Connected Accounts", path: "/accounts", icon: Activity },
            { name: "Settings", path: "/settings", icon: Settings },
        ],
    },
    
];

export default function DashboardLayout() {
    const { user, signOut } = useAuth();
    const navigate = useNavigate();

    const [mobileOpen, setMobileOpen] = useState(false);
    const [accountOpen, setAccountOpen] = useState(false);
    const [loggingOut, setLoggingOut] = useState(false);

    const handleLogout = async () => {
        setLoggingOut(true);

        try {
            await signOut();
            navigate("/login", { replace: true });
        } catch (error) {
            console.error("Gagal logout:", error);
            setLoggingOut(false);
        }
    };

    const sidebarContent = (
        <>
            <NavLink
                to="/dashboard"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 px-2"
            >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-background">
                    <AudioLines size={22} />
                </div>

                <span className="text-lg font-bold tracking-tight">
                    musicrecap<span className="text-accent">.</span>
                </span>
            </NavLink>

            <div className="mt-12 flex-1 space-y-8 overflow-y-auto">
                {navigation.map((group) => (
                    <div key={group.label}>
                        <p className="mb-3 px-3 text-[10px] font-bold tracking-[0.2em] text-muted">
                            {group.label}
                        </p>

                        <nav className="space-y-1">
                            {group.items.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <NavLink
                                        key={item.path}
                                        to={item.path}
                                        end={item.path === "/dashboard"}
                                        onClick={() => setMobileOpen(false)}
                                        className={({ isActive }) =>
                                            `flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition ${
                                                isActive
                                                    ? "bg-accent/10 font-semibold text-accent"
                                                    : "text-muted hover:bg-surface-light hover:text-foreground"
                                            }`
                                        }
                                    >
                                        <Icon size={17} strokeWidth={1.8} />
                                        {item.name}
                                    </NavLink>
                                );
                            })}
                        </nav>
                    </div>
                ))}
            </div>

            <div className="mt-6 border-t border-border pt-5">
                <button
                    type="button"
                    onClick={() => setAccountOpen(!accountOpen)}
                    className="flex w-full items-center gap-3 rounded-lg p-2 text-left transition hover:bg-surface-light"
                >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface-light text-sm font-bold text-accent">
                        {user?.email?.charAt(0).toUpperCase() ?? "U"}
                    </div>

                    <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-semibold text-foreground">
                            {user?.email}
                        </p>
                        <p className="mt-1 text-[10px] text-muted">
                            Personal account
                        </p>
                    </div>

                    <ChevronDown
                        size={15}
                        className={`text-muted transition ${accountOpen ? "rotate-180" : ""}`}
                    />
                </button>

                {accountOpen && (
                    <button
                        type="button"
                        onClick={handleLogout}
                        disabled={loggingOut}
                        className="mt-2 flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-red-400 transition hover:bg-red-500/10 disabled:opacity-50"
                    >
                        <LogOut size={16} />
                        {loggingOut ? "Signing out..." : "Sign out"}
                    </button>
                )}
            </div>
        </>
    );

    return (
        <div className="min-h-screen bg-background text-foreground lg:flex">
            {/* Desktop sidebar */}
            <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-border bg-background p-6 lg:flex">
                {sidebarContent}
            </aside>

            {/* Mobile header */}
            <header className="sticky top-0 z-40 flex items-center justify-between border-b border-border bg-background/95 px-5 py-4 backdrop-blur lg:hidden">
                <NavLink to="/dashboard" className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-background">
                        <AudioLines size={20} />
                    </div>

                    <span className="font-bold">
                        musicrecap<span className="text-accent">.</span>
                    </span>
                </NavLink>

                <button
                    type="button"
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
                    aria-expanded={mobileOpen}
                    className="rounded-lg border border-border p-2 text-muted hover:text-white"
                >
                    {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
            </header>

            {/* Mobile navigation */}
            {mobileOpen && (
                <div className="fixed inset-0 z-50 bg-background lg:hidden">
                    <div className="flex h-full flex-col overflow-y-auto p-6">
                        <div className="mb-8 flex items-center justify-between">
                            <span className="font-bold">
                                Navigation<span className="text-accent">.</span>
                            </span>

                            <button
                                type="button"
                                onClick={() => setMobileOpen(false)}
                                className="rounded-lg border border-border p-2 text-muted"
                            >
                                <X size={19} />
                            </button>
                        </div>

                        {sidebarContent}
                    </div>
                </div>
            )}

            <main className="min-w-0 flex-1">
                <Outlet />
            </main>
        </div>
    );
}
