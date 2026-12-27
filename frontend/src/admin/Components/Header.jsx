
import { Menu, Bell, UserCircle } from "lucide-react";

export default function Header({ setSidebarOpen }) {
    return (
        <header className="h-20 bg-white border-b border-gray-200 px-4 md:px-8 flex items-center justify-between sticky top-0 z-30">

            <div className="flex items-center gap-4">
                <button
                    onClick={() => setSidebarOpen(true)}
                    className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
                >
                    <Menu size={24} />
                </button>

                <div>
                    <h2 className="font-bold text-secondary text-lg">
                        Admin Panel
                    </h2>
                    <p className="text-xs text-gray-500">
                        Manage your Shopzy store
                    </p>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <button className="relative p-2 hover:bg-gray-100 rounded-full">
                    <Bell size={21} className="text-secondary" />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
                </button>

                <div className="flex items-center gap-2">
                    <UserCircle size={34} className="text-primary" />
                    <div className="hidden sm:block">
                        <p className="text-sm font-bold text-secondary">
                            Admin
                        </p>
                        <p className="text-xs text-gray-500">
                            Administrator
                        </p>
                    </div>
                </div>
            </div>
        </header>
    );
}
