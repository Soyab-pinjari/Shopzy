
import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    Package,
    PackagePlus,
    Users,
    ShoppingBag,
    Tags,
    // Settings,
    Store,
    X,
    LogOut
} from "lucide-react";

const menuItems = [
    { name: "Dashboard", path: "/admin", icon: LayoutDashboard },
    { name: "Create Product", path: "/admin/create-product", icon: PackagePlus },
    { name: "All Products", path: "/admin/products", icon: Package },
    { name: "Users", path: "/admin/users", icon: Users },
    { name: "Orders", path: "/admin/orders", icon: ShoppingBag },
    { name: "Categories", path: "/admin/categories", icon: Tags },
  
];

export default function Sidebar({ sidebarOpen, setSidebarOpen }) {
    return (
        <>
            {sidebarOpen && (
                <div
                    onClick={() => setSidebarOpen(false)}
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                />
            )}

            <aside className={`fixed top-0 left-0 z-50 h-screen w-64 bg-secondary text-white flex flex-col transition-transform duration-300
                ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>

                <div className="h-20 px-6 flex items-center justify-between border-b border-white/10">
                    <div className="flex items-center gap-2">
                        <div className="bg-primary p-2 rounded-lg">
                            <Store size={24} />
                        </div>
                        <span className="text-2xl font-extrabold">
                            Shop<span className="text-primary">zy</span>
                        </span>
                    </div>

                    <button
                        onClick={() => setSidebarOpen(false)}
                        className="lg:hidden"
                    >
                        <X />
                    </button>
                </div>

                <div className="px-5 pt-7 pb-3">
                    <p className="text-xs uppercase tracking-widest text-gray-400 font-semibold">
                        Main Menu
                    </p>
                </div>

                <nav className="flex-1 px-3 space-y-2 overflow-y-auto">
                    {menuItems.map((item) => {
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.path === "/admin"}
                                onClick={() => setSidebarOpen(false)}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                                        isActive
                                            ? "bg-primary text-white shadow-lg shadow-orange-500/20"
                                            : "text-gray-300 hover:bg-white/10 hover:text-white"
                                    }`
                                }
                            >
                                <Icon size={20} />
                                <span className="font-medium">{item.name}</span>
                            </NavLink>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-white/10">
                    <button
                        onClick={() => {
                            localStorage.removeItem("token");
                            window.location.href = "/login";
                        }}
                        className="flex items-center gap-3 w-full px-4 py-3 text-gray-300 hover:bg-red-500/20 hover:text-red-400 rounded-lg transition"
                    >
                        <LogOut size={20} />
                        Logout
                    </button>
                </div>
            </aside>
        </>
    );
}
