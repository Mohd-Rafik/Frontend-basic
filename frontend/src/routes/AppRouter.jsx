import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import AppNavbar from "../components/Navbar";
import OnboardingPage from "../pages/onboarding";
import DashboardPage from "../pages/dashboard";

function RootLayout() {
    return (
        <>
            <AppNavbar />
            <main className="min-h-screen bg-gray-50 py-6">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <Outlet />
                </div>
            </main>
        </>
    );
}

const router = createBrowserRouter([
    {
        path: "/",
        element: <RootLayout />,
        children: [
            { index: true, element: <OnboardingPage /> },
            { path: "onboarding", element: <OnboardingPage /> },
            { path: "dashboard", element: <DashboardPage /> },
        ],
    },
]);

export default function AppRouter() {
    return <RouterProvider router={router} />;
}
