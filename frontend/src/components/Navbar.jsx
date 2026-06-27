import React from "react";
import { Link } from "react-router-dom";

export default function AppNavbar() {
    return (
        <nav className="bg-white border-b border-gray-200">
            <div className="mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
                <Link to="/" className="text-lg font-semibold text-gray-900">
                    MyApp
                </Link>
                <div className="flex items-center gap-4">
                    <Link
                        to="/onboarding"
                        className="text-sm font-medium text-gray-600 hover:text-gray-900"
                    >
                        Onboarding
                    </Link>
                    <Link
                        to="/dashboard"
                        className="text-sm font-medium text-gray-600 hover:text-gray-900"
                    >
                        Dashboard
                    </Link>
                </div>
            </div>
        </nav>
    );
}
