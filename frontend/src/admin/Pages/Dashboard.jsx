
import {
    IndianRupee,
    ShoppingBag,
    Users,
    Package,
    TrendingUp,
    // ArrowUpRight,
    Plus
} from "lucide-react";
import { Link } from "react-router-dom";

const stats = [
    {
        title: "Total Revenue",
        value: "₹45,650",
        change: "+12.5%",
        icon: IndianRupee,
        color: "bg-orange-100 text-primary"
    },
    {
        title: "Total Orders",
        value: "248",
        change: "+8.2%",
        icon: ShoppingBag,
        color: "bg-blue-100 text-blue-600"
    },
    {
        title: "Total Products",
        value: "156",
        change: "+5.4%",
        icon: Package,
        color: "bg-purple-100 text-purple-600"
    },
    {
        title: "Total Users",
        value: "1,245",
        change: "+15.8%",
        icon: Users,
        color: "bg-green-100 text-green-600"
    }
];

const orders = [
    { id: "#ORD-1001", customer: "Rahul Sharma", amount: "₹2,499", status: "Delivered" },
    { id: "#ORD-1002", customer: "Priya Patel", amount: "₹1,899", status: "Pending" },
    { id: "#ORD-1003", customer: "Amit Kumar", amount: "₹4,599", status: "Processing" },
    { id: "#ORD-1004", customer: "Neha Shah", amount: "₹999", status: "Delivered" }
];

export default function Dashboard() {
    return (
        <div className="space-y-8">

            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl md:text-3xl font-extrabold text-secondary">
                        Dashboard
                    </h1>
                    <p className="text-gray-500 mt-1">
                        Welcome back! Here's what's happening with your store.
                    </p>
                </div>

                <Link to="/admin/create-product" className="btn-primary">
                    <Plus size={20} />
                    Add Product
                </Link>
            </div>

            {/* Statistics */}

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <div
                            key={stat.title}
                            className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm"
                        >
                            <div className="flex justify-between items-center">
                                <div className={`p-3 rounded-xl ${stat.color}`}>
                                    <Icon size={24} />
                                </div>

                                <span className="text-sm font-semibold text-green-600 flex items-center gap-1">
                                    <TrendingUp size={15} />
                                    {stat.change}
                                </span>
                            </div>

                            <p className="text-gray-500 mt-5 text-sm font-medium">
                                {stat.title}
                            </p>

                            <h2 className="text-2xl font-extrabold text-secondary mt-1">
                                {stat.value}
                            </h2>
                        </div>
                    );
                })}
            </div>

          

          

            {/* Recent orders */}

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-5 flex items-center justify-between">
                    <h2 className="text-lg font-bold text-secondary">
                        Recent Orders
                    </h2>

                    <Link to="/admin/orders" className="text-primary text-sm font-semibold">
                        View All
                    </Link>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 text-gray-500 text-sm">
                            <tr>
                                <th className="p-4">Order ID</th>
                                <th className="p-4">Customer</th>
                                <th className="p-4">Amount</th>
                                <th className="p-4">Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {orders.map((order) => (
                                <tr key={order.id} className="border-t border-gray-100 text-sm">
                                    <td className="p-4 font-semibold text-secondary">
                                        {order.id}
                                    </td>
                                    <td className="p-4">{order.customer}</td>
                                    <td className="p-4 font-semibold">
                                        {order.amount}
                                    </td>
                                    <td className="p-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                            order.status === "Delivered"
                                                ? "bg-green-100 text-green-700"
                                                : order.status === "Pending"
                                                ? "bg-orange-100 text-orange-700"
                                                : "bg-blue-100 text-blue-700"
                                        }`}>
                                            {order.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    );
}
