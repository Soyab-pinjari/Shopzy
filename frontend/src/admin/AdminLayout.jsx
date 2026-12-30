
import { useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "./Components/Header";
import Sidebar from "./Components/Sidebar";


export default function AdminLayout() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-background font-inter">
            <Sidebar
                sidebarOpen={sidebarOpen}
                setSidebarOpen={setSidebarOpen}
            />

            <div className="lg:ml-64 min-h-screen flex flex-col">
                <Header setSidebarOpen={setSidebarOpen} />

                <main className="p-4 md:p-6 lg:p-8 flex-1">
                    <Outlet />
                </main>
                
                <footer className="px-6 py-4 text-center text-sm text-gray-500 border-t bg-white">
                    © 2026 Shopzy. All rights reserved.
                </footer>
            </div>
        </div>
    );
}
