"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Edit2, Trash2, MapPin, CheckCircle, Home, Briefcase } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogFooter,
    DialogClose,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export interface Address {
    id: string;
    type: "Home" | "Work" | "Other";
    name: string;
    phone: string;
    street: string;
    city: string;
    state: string;
    pincode: string;
    isDefault?: boolean;
}

const mockAddresses: Address[] = [
    {
        id: "addr_1",
        type: "Home",
        name: "John Doe",
        phone: "9876543210",
        street: "123, Rose Villa, Park Street",
        city: "Mumbai",
        state: "Maharashtra",
        pincode: "400001",
        isDefault: true,
    },
];

interface AddressManagerProps {
    selectedAddressId: string | null;
    onSelectAddress: (address: Address) => void;
}

export function AddressManager({ selectedAddressId, onSelectAddress }: AddressManagerProps) {
    const [addresses, setAddresses] = useState<Address[]>([]);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);

    // Form State
    const [formData, setFormData] = useState<Partial<Address>>({
        type: "Home",
        name: "",
        phone: "",
        street: "",
        city: "",
        state: "",
        pincode: "",
    });

    useEffect(() => {
        // Load from local storage or fallback to mock
        const stored = localStorage.getItem("navaa_addresses");
        if (stored) {
            const parsed = JSON.parse(stored);
            setAddresses(parsed);
            // Auto-select default
            const defaultAddr = parsed.find((a: Address) => a.isDefault);
            if (defaultAddr && !selectedAddressId) onSelectAddress(defaultAddr);
        } else {
            setAddresses(mockAddresses);
            localStorage.setItem("navaa_addresses", JSON.stringify(mockAddresses));
            if (!selectedAddressId) onSelectAddress(mockAddresses[0]);
        }
    }, []);

    const saveAddresses = (newAddresses: Address[]) => {
        setAddresses(newAddresses);
        localStorage.setItem("navaa_addresses", JSON.stringify(newAddresses));
    };

    const handleSaveAddress = () => {
        if (!formData.name || !formData.street || !formData.city || !formData.pincode || !formData.phone) {
            toast.error("Please fill all required fields");
            return;
        }

        let newAddresses = [...addresses];

        if (editingId) {
            // Update existing
            newAddresses = newAddresses.map(addr =>
                addr.id === editingId ? { ...addr, ...formData } as Address : addr
            );
            toast.success("Address updated successfully");
        } else {
            // Add new
            const newAddr: Address = {
                id: `addr_${Date.now()}`,
                ...formData,
            } as Address;
            newAddresses = [newAddr, ...newAddresses];
            toast.success("New address added");
        }

        saveAddresses(newAddresses);
        setIsFormOpen(false);
        resetForm();
    };

    const handleDelete = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        const newAddresses = addresses.filter(a => a.id !== id);
        saveAddresses(newAddresses);
        toast.success("Address deleted");

        if (selectedAddressId === id && newAddresses.length > 0) {
            onSelectAddress(newAddresses[0]);
        }
    };

    const handleEdit = (addr: Address, e: React.MouseEvent) => {
        e.stopPropagation();
        setFormData(addr);
        setEditingId(addr.id);
        setIsFormOpen(true);
    };

    const resetForm = () => {
        setFormData({ type: "Home", name: "", phone: "", street: "", city: "", state: "", pincode: "" });
        setEditingId(null);
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-rose-500" />
                    Select Delivery Address
                </h3>
                <Button
                    variant="outline"
                    size="sm"
                    className="gap-2 text-rose-600 border-rose-200 hover:bg-rose-50"
                    onClick={() => { resetForm(); setIsFormOpen(true); }}
                >
                    <Plus className="w-4 h-4" /> Add New
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {addresses.map((addr) => (
                    <div
                        key={addr.id}
                        onClick={() => onSelectAddress(addr)}
                        className={cn(
                            "relative p-4 rounded-xl border-2 transition-all cursor-pointer hover:shadow-md",
                            selectedAddressId === addr.id
                                ? "border-rose-500 bg-rose-50/30"
                                : "border-gray-100 bg-white hover:border-rose-200"
                        )}
                    >
                        {selectedAddressId === addr.id && (
                            <div className="absolute top-3 right-3 text-rose-500">
                                <CheckCircle className="w-5 h-5 fill-rose-500 text-white" />
                            </div>
                        )}

                        <div className="flex items-center gap-2 mb-2">
                            <span className={cn(
                                "text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full",
                                addr.type === "Home" ? "bg-blue-100 text-blue-700" : "bg-orange-100 text-orange-700"
                            )}>
                                {addr.type}
                            </span>
                            <span className="font-semibold text-gray-900">{addr.name}</span>
                        </div>

                        <p className="text-sm text-gray-600 leading-relaxed mb-1">
                            {addr.street}, {addr.city}
                        </p>
                        <p className="text-sm text-gray-600 mb-3">
                            {addr.state} - <span className="font-medium text-gray-900">{addr.pincode}</span>
                        </p>
                        <p className="text-sm font-medium text-gray-900">
                            Phone: {addr.phone}
                        </p>

                        <div className="flex justify-end gap-2 mt-2">
                            <button onClick={(e) => handleEdit(addr, e)} className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors">
                                <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button onClick={(e) => handleDelete(addr.id, e)} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors">
                                <Trash2 className="w-3.5 h-3.5" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Add/Edit Modal */}
            <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle>{editingId ? "Edit Address" : "Add New Address"}</DialogTitle>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="flex gap-4 mb-2">
                            {["Home", "Work", "Other"].map((type) => (
                                <button
                                    key={type}
                                    onClick={() => setFormData({ ...formData, type: type as any })}
                                    className={cn(
                                        "flex-1 py-2 text-sm font-medium rounded-lg border",
                                        formData.type === type
                                            ? "border-rose-500 bg-rose-50 text-rose-700"
                                            : "border-gray-200 text-gray-600 hover:bg-gray-50"
                                    )}
                                >
                                    {type}
                                </button>
                            ))}
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <Input
                                placeholder="Full Name"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                            <Input
                                placeholder="Phone Number"
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            />
                        </div>
                        <Input
                            placeholder="Address (House No, Building, Street)"
                            value={formData.street}
                            onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                        />
                        <div className="grid grid-cols-2 gap-3">
                            <Input
                                placeholder="City"
                                value={formData.city}
                                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                            />
                            <Input
                                placeholder="Pincode"
                                value={formData.pincode}
                                onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                            />
                        </div>
                        <Input
                            placeholder="State"
                            value={formData.state}
                            onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                        />
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsFormOpen(false)}>Cancel</Button>
                        <Button onClick={handleSaveAddress} className="bg-rose-500 hover:bg-rose-600">Save Address</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
