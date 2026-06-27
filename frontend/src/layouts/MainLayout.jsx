import React from "react";
import AppNavbar from "../components/Navbar";

export default function MainLayout({ children }) {
    return (
        <>
            <AppNavbar />

            <main className="min-h-screen bg-gray-50 py-6">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {children}
                </div>
            </main>
        </>
    );
}