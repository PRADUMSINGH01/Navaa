import { Truck, ShieldCheck, RotateCcw, IndianRupee } from "lucide-react";

const perks = [
    { icon: Truck, label: "Free Shipping", detail: "On orders above ₹999" },
    { icon: IndianRupee, label: "COD Available", detail: "Cash on delivery" },
    { icon: RotateCcw, label: "Easy Returns", detail: "7 day return policy" },
    { icon: ShieldCheck, label: "Secure Payment", detail: "100% safe checkout" },
];

export function TrustBar() {
    return (
        <section className="border-y border-rose-100 bg-white/80 backdrop-blur-sm">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-rose-100">
                    {perks.map((perk) => (
                        <div
                            key={perk.label}
                            className="flex items-center gap-3 py-5 md:py-6 justify-center"
                        >
                            <perk.icon className="w-5 h-5 text-rose-500 shrink-0" strokeWidth={1.5} />
                            <div className="text-left">
                                <p className="text-sm font-semibold text-gray-900 leading-tight">{perk.label}</p>
                                <p className="text-[11px] text-gray-400 hidden md:block">{perk.detail}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
