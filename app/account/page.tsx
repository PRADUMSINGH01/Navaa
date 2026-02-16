"use client";

import { useState, useEffect, useCallback } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    User,
    MapPin,
    Package,
    Settings,
    LogOut,
    Plus,
    Trash2,
    Edit3,
    Check,
    X,
    ChevronRight,
    Loader2,
    Phone,
    Mail,
    Home,
    Star,
} from "lucide-react";
import { toast } from "sonner";
import { AnimatePresence, motion } from "framer-motion";

// ─── Types ──────────────────────────────────────────────────
interface Address {
    id: string;
    name: string;
    phone: string;
    line1: string;
    line2: string;
    city: string;
    state: string;
    pincode: string;
    isDefault: boolean;
}

interface Order {
    id: string;
    createdAt: string;
    status: string;
    total: number;
    items: { name: string; qty: number; price: number }[];
}

interface UserProfile {
    id: string;
    name: string;
    email: string;
    phone: string;
}

// ─── Tab Config ─────────────────────────────────────────────
const TABS = [
    { id: "profile", label: "Profile", icon: User },
    { id: "addresses", label: "Addresses", icon: MapPin },
    { id: "orders", label: "Orders", icon: Package },
    { id: "settings", label: "Settings", icon: Settings },
] as const;

type TabId = (typeof TABS)[number]["id"];

// ─── Main Component ─────────────────────────────────────────
function AccountContent() {
    const { data: session, status } = useSession();
    const router = useRouter();
    const searchParams = useSearchParams();
    const initialTab = (searchParams.get("tab") as TabId) || "profile";

    const [activeTab, setActiveTab] = useState<TabId>(initialTab);

    useEffect(() => {
        if (status === "unauthenticated") {
            router.push("/auth/login");
        }
    }, [status, router]);

    if (status === "loading") {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <Loader2 className="w-8 h-8 animate-spin text-pink-500" />
            </div>
        );
    }

    if (!session?.user) return null;

    return (
        <div className="min-h-screen bg-gray-50/50">
            {/* Header */}
            <div className="bg-white border-b">
                <div className="container mx-auto px-4 py-8">
                    <h1 className="text-3xl font-serif font-bold text-gray-900">
                        My Account
                    </h1>
                    <p className="text-gray-500 mt-1">
                        Manage your profile, addresses, and orders
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-6">
                <div className="flex flex-col lg:flex-row gap-6">
                    {/* Sidebar */}
                    <aside className="w-full lg:w-64 shrink-0">
                        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm">
                            {/* User Card */}
                            <div className="p-5 border-b border-gray-100 bg-gradient-to-br from-pink-50 to-white">
                                <div className="w-14 h-14 rounded-full bg-pink-100 flex items-center justify-center mb-3">
                                    <User className="w-7 h-7 text-pink-600" />
                                </div>
                                <p className="font-semibold text-gray-900 truncate">
                                    {session.user.name || "User"}
                                </p>
                                <p className="text-xs text-gray-500 truncate">
                                    {session.user.email || "No email"}
                                </p>
                            </div>

                            {/* Tabs */}
                            <nav className="p-2">
                                {TABS.map((tab) => {
                                    const Icon = tab.icon;
                                    const isActive = activeTab === tab.id;
                                    return (
                                        <button
                                            key={tab.id}
                                            onClick={() => setActiveTab(tab.id)}
                                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${isActive
                                                ? "bg-pink-50 text-pink-700"
                                                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                                                }`}
                                        >
                                            <Icon
                                                className={`w-4 h-4 ${isActive ? "text-pink-600" : "text-gray-400"
                                                    }`}
                                            />
                                            {tab.label}
                                            <ChevronRight
                                                className={`w-4 h-4 ml-auto transition-transform ${isActive ? "text-pink-400" : "text-gray-300"
                                                    }`}
                                            />
                                        </button>
                                    );
                                })}
                            </nav>
                        </div>
                    </aside>

                    {/* Content */}
                    <main className="flex-1 min-w-0">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.2 }}
                            >
                                {activeTab === "profile" && <ProfileTab />}
                                {activeTab === "addresses" && <AddressesTab />}
                                {activeTab === "orders" && <OrdersTab />}
                                {activeTab === "settings" && <SettingsTab />}
                            </motion.div>
                        </AnimatePresence>
                    </main>
                </div>
            </div>
        </div>
    );
}

// ─── Main Page Component (Wrapped in Suspense) ────────────────
import { Suspense } from "react";

export default function AccountPage() {
    return (
        <Suspense
            fallback={
                <div className="flex items-center justify-center min-h-screen">
                    <Loader2 className="w-8 h-8 animate-spin text-pink-500" />
                </div>
            }
        >
            <AccountContent />
        </Suspense>
    );
}

// ─── Profile Tab ─────────────────────────────────────────────
function ProfileTab() {
    const { data: session } = useSession();
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    useEffect(() => {
        async function load() {
            setLoading(true);
            try {
                const res = await fetch("/api/user/profile");
                if (res.ok) {
                    const data = await res.json();
                    setName(data.name || session?.user?.name || "");
                    setEmail(data.email || session?.user?.email || "");
                }
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        }
        load();
    }, [session]);

    const handleSave = async () => {
        setSaving(true);
        try {
            const res = await fetch("/api/user/profile", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email }),
            });
            if (res.ok) {
                toast.success("Profile updated!");
            } else {
                toast.error("Failed to update profile");
            }
        } catch (e) {
            toast.error("An error occurred");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <TabSkeleton />;
    }

    return (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
            <div className="p-6 border-b border-gray-100">
                <h2 className="text-lg font-semibold text-gray-900">
                    Personal Information
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                    Update your personal details
                </p>
            </div>
            <div className="p-6 space-y-5">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Full Name
                    </label>
                    <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter your full name"
                            className="pl-10"
                        />
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Email Address
                    </label>
                    <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            className="pl-10"
                            type="email"
                        />
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Phone Number
                    </label>
                    <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input
                            value={session?.user?.name || ""}
                            disabled
                            className="pl-10 bg-gray-50 text-gray-500"
                        />
                    </div>
                    <p className="text-xs text-gray-400 mt-1">
                        Phone number can be changed in Settings
                    </p>
                </div>

                <div className="pt-2">
                    <Button onClick={handleSave} disabled={saving} className="bg-pink-600 hover:bg-pink-700 text-white">
                        {saving ? (
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        ) : (
                            <Check className="w-4 h-4 mr-2" />
                        )}
                        Save Changes
                    </Button>
                </div>
            </div>
        </div>
    );
}

// ─── Addresses Tab ───────────────────────────────────────────
function AddressesTab() {
    const [addresses, setAddresses] = useState<Address[]>([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        line1: "",
        line2: "",
        city: "",
        state: "",
        pincode: "",
        isDefault: false,
    });
    const [saving, setSaving] = useState(false);

    const loadAddresses = useCallback(async () => {
        setLoading(true);
        try {
            const res = await fetch("/api/user/addresses");
            if (res.ok) {
                setAddresses(await res.json());
            }
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadAddresses();
    }, [loadAddresses]);

    const handleAdd = async () => {
        setSaving(true);
        try {
            const res = await fetch("/api/user/addresses", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });
            if (res.ok) {
                toast.success("Address added!");
                setShowForm(false);
                setFormData({
                    name: "",
                    phone: "",
                    line1: "",
                    line2: "",
                    city: "",
                    state: "",
                    pincode: "",
                    isDefault: false,
                });
                loadAddresses();
            } else {
                const data = await res.json();
                toast.error(data.error || "Failed to add address");
            }
        } catch (e) {
            toast.error("An error occurred");
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id: string) => {
        try {
            const res = await fetch(`/api/user/addresses?id=${id}`, {
                method: "DELETE",
            });
            if (res.ok) {
                toast.success("Address deleted");
                loadAddresses();
            }
        } catch (e) {
            toast.error("Failed to delete");
        }
    };

    if (loading) return <TabSkeleton />;

    return (
        <div className="space-y-4">
            {/* Header */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 flex items-center justify-between">
                <div>
                    <h2 className="text-lg font-semibold text-gray-900">
                        Saved Addresses
                    </h2>
                    <p className="text-sm text-gray-500">
                        {addresses.length} address{addresses.length !== 1 ? "es" : ""} saved
                    </p>
                </div>
                <Button
                    onClick={() => setShowForm(!showForm)}
                    className="bg-pink-600 hover:bg-pink-700 text-white"
                >
                    {showForm ? <X className="w-4 h-4 mr-2" /> : <Plus className="w-4 h-4 mr-2" />}
                    {showForm ? "Cancel" : "Add New"}
                </Button>
            </div>

            {/* Add Form */}
            <AnimatePresence>
                {showForm && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="bg-white rounded-xl border border-pink-100 shadow-sm p-6 space-y-4">
                            <h3 className="font-semibold text-gray-900">New Address</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Full Name *
                                    </label>
                                    <Input
                                        value={formData.name}
                                        onChange={(e) =>
                                            setFormData({ ...formData, name: e.target.value })
                                        }
                                        placeholder="Name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Phone *
                                    </label>
                                    <Input
                                        value={formData.phone}
                                        onChange={(e) =>
                                            setFormData({ ...formData, phone: e.target.value })
                                        }
                                        placeholder="Phone number"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Address Line 1 *
                                </label>
                                <Input
                                    value={formData.line1}
                                    onChange={(e) =>
                                        setFormData({ ...formData, line1: e.target.value })
                                    }
                                    placeholder="House No, Building, Street"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Address Line 2
                                </label>
                                <Input
                                    value={formData.line2}
                                    onChange={(e) =>
                                        setFormData({ ...formData, line2: e.target.value })
                                    }
                                    placeholder="Locality, Area (optional)"
                                />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        City *
                                    </label>
                                    <Input
                                        value={formData.city}
                                        onChange={(e) =>
                                            setFormData({ ...formData, city: e.target.value })
                                        }
                                        placeholder="City"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        State *
                                    </label>
                                    <Input
                                        value={formData.state}
                                        onChange={(e) =>
                                            setFormData({ ...formData, state: e.target.value })
                                        }
                                        placeholder="State"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Pincode *
                                    </label>
                                    <Input
                                        value={formData.pincode}
                                        onChange={(e) =>
                                            setFormData({ ...formData, pincode: e.target.value })
                                        }
                                        placeholder="Pincode"
                                    />
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    id="isDefault"
                                    checked={formData.isDefault}
                                    onChange={(e) =>
                                        setFormData({ ...formData, isDefault: e.target.checked })
                                    }
                                    className="w-4 h-4 rounded border-gray-300 text-pink-600 focus:ring-pink-500"
                                />
                                <label htmlFor="isDefault" className="text-sm text-gray-600">
                                    Set as default address
                                </label>
                            </div>
                            <Button
                                onClick={handleAdd}
                                disabled={saving}
                                className="bg-pink-600 hover:bg-pink-700 text-white"
                            >
                                {saving ? (
                                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                ) : (
                                    <Check className="w-4 h-4 mr-2" />
                                )}
                                Save Address
                            </Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Address Cards */}
            {addresses.length === 0 && !showForm ? (
                <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-12 text-center">
                    <MapPin className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500 font-medium">No saved addresses</p>
                    <p className="text-sm text-gray-400 mt-1">
                        Add an address for faster checkout
                    </p>
                </div>
            ) : (
                addresses.map((addr) => (
                    <div
                        key={addr.id}
                        className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 flex items-start gap-4"
                    >
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${addr.isDefault ? "bg-pink-100" : "bg-gray-100"
                            }`}>
                            <Home className={`w-5 h-5 ${addr.isDefault ? "text-pink-600" : "text-gray-400"}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                                <p className="font-semibold text-gray-900">{addr.name}</p>
                                {addr.isDefault && (
                                    <span className="text-[10px] font-bold uppercase bg-pink-100 text-pink-700 px-2 py-0.5 rounded-full">
                                        Default
                                    </span>
                                )}
                            </div>
                            <p className="text-sm text-gray-600">
                                {addr.line1}
                                {addr.line2 ? `, ${addr.line2}` : ""}
                            </p>
                            <p className="text-sm text-gray-600">
                                {addr.city}, {addr.state} – {addr.pincode}
                            </p>
                            <p className="text-sm text-gray-400 mt-1">📞 {addr.phone}</p>
                        </div>
                        <button
                            onClick={() => handleDelete(addr.id)}
                            className="p-2 hover:bg-red-50 rounded-lg transition-colors text-gray-400 hover:text-red-500"
                        >
                            <Trash2 className="w-4 h-4" />
                        </button>
                    </div>
                ))
            )}
        </div>
    );
}

// ─── Orders Tab ──────────────────────────────────────────────
function OrdersTab() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function load() {
            setLoading(true);
            try {
                const res = await fetch("/api/user/orders");
                if (res.ok) {
                    setOrders(await res.json());
                }
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        }
        load();
    }, []);

    if (loading) return <TabSkeleton />;

    const statusStyles: Record<string, string> = {
        pending: "bg-yellow-100 text-yellow-800",
        confirmed: "bg-blue-100 text-blue-800",
        shipped: "bg-purple-100 text-purple-800",
        delivered: "bg-green-100 text-green-800",
        cancelled: "bg-red-100 text-red-800",
    };

    return (
        <div className="space-y-4">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900">My Orders</h2>
                <p className="text-sm text-gray-500">
                    {orders.length} order{orders.length !== 1 ? "s" : ""}
                </p>
            </div>

            {orders.length === 0 ? (
                <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-12 text-center">
                    <Package className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500 font-medium">No orders yet</p>
                    <p className="text-sm text-gray-400 mt-1">
                        Your order history will appear here
                    </p>
                </div>
            ) : (
                orders.map((order) => (
                    <div
                        key={order.id}
                        className="bg-white rounded-xl border border-gray-100 shadow-sm p-5"
                    >
                        <div className="flex items-center justify-between mb-3">
                            <div>
                                <p className="text-xs text-gray-400 font-mono">
                                    #{order.id.slice(0, 8).toUpperCase()}
                                </p>
                                <p className="text-sm text-gray-600">
                                    {new Date(order.createdAt).toLocaleDateString("en-IN", {
                                        day: "numeric",
                                        month: "short",
                                        year: "numeric",
                                    })}
                                </p>
                            </div>
                            <span
                                className={`text-xs font-semibold px-3 py-1 rounded-full uppercase ${statusStyles[order.status?.toLowerCase()] ||
                                    "bg-gray-100 text-gray-600"
                                    }`}
                            >
                                {order.status}
                            </span>
                        </div>
                        {order.items?.map((item, i) => (
                            <div
                                key={i}
                                className="flex justify-between text-sm text-gray-600 py-1"
                            >
                                <span>
                                    {item.name} × {item.qty}
                                </span>
                                <span className="font-medium">₹{item.price * item.qty}</span>
                            </div>
                        ))}
                        <div className="flex justify-between border-t border-gray-100 pt-3 mt-3">
                            <span className="font-semibold text-gray-900">Total</span>
                            <span className="font-bold text-pink-600">
                                ₹{order.total?.toLocaleString("en-IN")}
                            </span>
                        </div>
                    </div>
                ))
            )}
        </div>
    );
}

// ─── Settings Tab ────────────────────────────────────────────
function SettingsTab() {
    const router = useRouter();

    const handleSignOut = async () => {
        await signOut({ redirect: false });
        router.push("/");
        toast.success("Signed out successfully");
    };

    return (
        <div className="space-y-4">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900">Settings</h2>
                <p className="text-sm text-gray-500">
                    Manage your account settings
                </p>
            </div>

            {/* Change Number */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
                <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-pink-100 flex items-center justify-center shrink-0">
                        <Phone className="w-5 h-5 text-pink-600" />
                    </div>
                    <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">Change Phone Number</h3>
                        <p className="text-sm text-gray-500 mt-1">
                            To change your phone number, sign out and sign in with a new number.
                            Your account data will be linked to the new number.
                        </p>
                    </div>
                </div>
            </div>

            {/* Sign Out */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center shrink-0">
                            <LogOut className="w-5 h-5 text-red-500" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-gray-900">Sign Out</h3>
                            <p className="text-sm text-gray-500">
                                Sign out of your account
                            </p>
                        </div>
                    </div>
                    <Button
                        variant="outline"
                        onClick={handleSignOut}
                        className="border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700"
                    >
                        <LogOut className="w-4 h-4 mr-2" />
                        Sign Out
                    </Button>
                </div>
            </div>
        </div>
    );
}

// ─── Skeleton ────────────────────────────────────────────────
function TabSkeleton() {
    return (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-4 animate-pulse">
            <div className="h-6 bg-gray-200 rounded w-1/3" />
            <div className="h-4 bg-gray-100 rounded w-2/3" />
            <div className="space-y-3 pt-4">
                <div className="h-10 bg-gray-100 rounded" />
                <div className="h-10 bg-gray-100 rounded" />
                <div className="h-10 bg-gray-100 rounded" />
            </div>
        </div>
    );
}
