import {
    BrowserRouter,
    Navigate,
    Route,
    Routes,
} from "react-router-dom";

import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/shared/ProtectedRoute";
import DashboardLayout from "@/components/layout/DashboardLayout";

import Login from "@/pages/auth/Login";
import Register from "@/pages/auth/Register";
import ForgotPassword from "@/pages/auth/ForgotPassword";
import Accounts from "@/pages/dashboard/Accounts";

import Overview from "@/pages/dashboard/Overview";
import PlaceholderPage from "@/pages/dashboard/PlaceholderPage";

function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />

            {/* Authentication */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />

            {/* Protected dashboard */}
            <Route element={<ProtectedRoute />}>
                <Route element={<DashboardLayout />}>
                    <Route path="/dashboard" element={<Overview />} />
                    <Route path="/accounts" element={<Accounts />} />
                    <Route
                        path="/history"
                        element={
                            <PlaceholderPage
                                title="Listening History"
                                description="Lihat seluruh riwayat lagu yang pernah kamu dengarkan."
                            />
                        }
                    />

                    <Route
                        path="/top-tracks"
                        element={
                            <PlaceholderPage
                                title="Top Tracks"
                                description="Temukan lagu yang paling sering kamu putar."
                            />
                        }
                    />

                    <Route
                        path="/top-artists"
                        element={
                            <PlaceholderPage
                                title="Top Artists"
                                description="Kenali artis yang paling banyak menemani aktivitas musikmu."
                            />
                        }
                    />

                    <Route
                        path="/statistics"
                        element={
                            <PlaceholderPage
                                title="Statistics"
                                description="Analisis kebiasaan mendengarkan musik melalui berbagai visualisasi data."
                            />
                        }
                    />

                    <Route
                        path="/calendar"
                        element={
                            <PlaceholderPage
                                title="Listening Calendar"
                                description="Jelajahi aktivitas mendengarkan musik berdasarkan tanggal."
                            />
                        }
                    />

                    <Route
                        path="/personality"
                        element={
                            <PlaceholderPage
                                title="Music Personality"
                                description="Temukan karakter musik berdasarkan kebiasaan mendengarkanmu."
                            />
                        }
                    />

                    <Route
                        path="/recap"
                        element={
                            <PlaceholderPage
                                title="My Recap"
                                description="Lihat rangkuman perjalanan musikmu dalam pengalaman interaktif."
                            />
                        }
                    />

                    <Route
                        path="/accounts"
                        element={
                            <PlaceholderPage
                                title="Connected Accounts"
                                description="Kelola akun Spotify dan YouTube Music yang terhubung."
                            />
                        }
                    />

                    <Route
                        path="/settings"
                        element={
                            <PlaceholderPage
                                title="Settings"
                                description="Atur preferensi, profil, dan pengaturan akun MusicRecap."
                            />
                        }
                    />
                </Route>
            </Route>

            <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
    );
}

export default function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <AppRoutes />
            </AuthProvider>
        </BrowserRouter>
    );
}
