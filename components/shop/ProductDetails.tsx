"use client";

import { ProductGallery } from "./ProductGallery";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Star, Truck, ShieldCheck, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";
import { toast } from "sonner";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";

interface ProductDetailsProps {
    product: any;
}

export function ProductDetails({ product }: ProductDetailsProps) {
    const [selectedSize, setSelectedSize] = useState("");
    const [quantity, setQuantity] = useState(1);

    // Normalize prices
    const numPrice = Number(String(product.price).replace(/[^0-9.]/g, "")) || 0;
    const numOriginal = product.originalPrice
        ? Number(String(product.originalPrice).replace(/[^0-9.]/g, "")) || 0
        : 0;

    // Normalize images - if only one image exists, create a gallery of 4 using the same one for demo
    const images = product.images?.length > 0
        ? product.images
        : product.image
            ? [product.image, product.image, product.image, product.image]
            : [];

    const discount =
        numOriginal > numPrice
            ? Math.round(((numOriginal - numPrice) / numOriginal) * 100)
            : 0;

    const { addItem, toggleCart } = useCartStore();

    const handleAddToCart = () => {
        if (!selectedSize) {
            toast.error("Please select a size", {
                description: "You must verify your size before adding to cart.",
                position: "bottom-center",
                className: "bg-red-50 border-red-200 text-red-800",
            });
            return;
        }

        const variantId = `${product.id}-${selectedSize}`;

        addItem({
            variantId,
            productId: product.id,
            name: product.name,
            price: numPrice,
            image: images[0] || "/placeholder.jpg",
            size: selectedSize,
            color: product.color || "Default", // You might want to make this dynamic if color selection is added
            quantity: quantity,
            slug: product.slug || product.id,
        });

        toast.success("Added to Bag", {
            description: `${product.name} - ${selectedSize} x ${quantity}`,
            action: {
                label: "View Bag",
                onClick: () => toggleCart(),
            },
        });
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Left Column: Gallery */}
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
            >
                <ProductGallery images={images} name={product.name} />
            </motion.div>

            {/* Right Column: Details */}
            <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex flex-col"
            >
                {/* Breadcrumb / Category */}
                <div className="mb-4">
                    <span className="text-sm font-medium text-rose-500 tracking-wider uppercase bg-rose-50 px-3 py-1 rounded-full">
                        {product.category?.replace("-", " ")}
                    </span>
                </div>

                {/* Title */}
                <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 leading-tight mb-2">
                    {product.name}
                </h1>

                {/* Rating Mockup */}
                <div className="flex items-center gap-2 mb-6">
                    <div className="flex text-amber-400">
                        <Star className="w-4 h-4 fill-current" />
                        <Star className="w-4 h-4 fill-current" />
                        <Star className="w-4 h-4 fill-current" />
                        <Star className="w-4 h-4 fill-current" />
                        <Star className="w-4 h-4 fill-current text-gray-200" />
                    </div>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-4 mb-8 border-b border-gray-100 pb-8">
                    <span className="text-3xl font-bold text-gray-900">
                        ₹{numPrice.toLocaleString("en-IN")}
                    </span>
                    {numOriginal > numPrice && (
                        <>
                            <span className="text-xl text-gray-400 line-through decoration-gray-300">
                                ₹{numOriginal.toLocaleString("en-IN")}
                            </span>
                            <span className="text-sm font-bold text-green-600 bg-green-50 px-2 py-1 rounded">
                                Save {discount}%
                            </span>
                        </>
                    )}
                </div>

                {/* Description */}
                <div className="prose prose-sm text-gray-600 mb-8 max-w-none">
                    <p className="leading-relaxed">
                        {product.description || "Experience the elegance of traditional craftsmanship with this diverse piece. Perfect for festive occasions or casual chic, it combines comfort with style."}
                    </p>
                </div>

                {/* Size Selector Mockup */}
                <div className="mb-8">
                    <div className="flex justify-between items-center mb-3">
                        <span className="font-semibold text-gray-900">Select Size</span>
                        <Dialog>
                            <DialogTrigger asChild>
                                <button className="text-xs text-rose-500 underline underline-offset-2 hover:text-rose-600">Size Chart</button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>Size Guide</DialogTitle>
                                    <DialogDescription>
                                        Compare your measurements with our chart to find your perfect fit.
                                    </DialogDescription>
                                </DialogHeader>
                                <div className="mt-4">
                                    <table className="w-full text-sm text-left">
                                        <thead className="bg-gray-50 uppercase text-xs">
                                            <tr>
                                                <th className="px-4 py-2">Size</th>
                                                <th className="px-4 py-2">Bust (in)</th>
                                                <th className="px-4 py-2">Waist (in)</th>
                                                <th className="px-4 py-2">Hip (in)</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100">
                                            <tr><td className="px-4 py-2 font-medium">XS</td><td className="px-4 py-2">32</td><td className="px-4 py-2">26</td><td className="px-4 py-2">34</td></tr>
                                            <tr><td className="px-4 py-2 font-medium">S</td><td className="px-4 py-2">34</td><td className="px-4 py-2">28</td><td className="px-4 py-2">36</td></tr>
                                            <tr><td className="px-4 py-2 font-medium">M</td><td className="px-4 py-2">36</td><td className="px-4 py-2">30</td><td className="px-4 py-2">38</td></tr>
                                            <tr><td className="px-4 py-2 font-medium">L</td><td className="px-4 py-2">38</td><td className="px-4 py-2">32</td><td className="px-4 py-2">40</td></tr>
                                            <tr><td className="px-4 py-2 font-medium">XL</td><td className="px-4 py-2">40</td><td className="px-4 py-2">34</td><td className="px-4 py-2">42</td></tr>
                                        </tbody>
                                    </table>
                                </div>
                            </DialogContent>
                        </Dialog>
                    </div>
                    <div className="flex gap-3">
                        {['XS', 'S', 'M', 'L', 'XL'].map((size) => (
                            <button
                                key={size}
                                onClick={() => setSelectedSize(size)}
                                className={cn(
                                    "w-12 h-12 rounded-lg border flex items-center justify-center font-medium transition-all text-sm",
                                    selectedSize === size
                                        ? "border-rose-500 bg-rose-50 text-rose-700"
                                        : "border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50"
                                )}
                            >
                                {size}
                            </button>
                        ))}
                    </div>
                    {!selectedSize && (
                        <p className="text-[10px] text-red-400 mt-2 h-4">* Please select a size</p>
                    )}
                </div>

                {/* Actions */}
                <div className="flex gap-4 mb-10">
                    <div className="flex items-center border border-gray-200 rounded-lg">
                        <button
                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                            className="w-10 h-12 flex items-center justify-center text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                        >
                            -
                        </button>
                        <div className="w-10 h-12 flex items-center justify-center font-semibold text-gray-900 border-x border-gray-100">
                            {quantity}
                        </div>
                        <button
                            onClick={() => setQuantity(quantity + 1)}
                            className="w-10 h-12 flex items-center justify-center text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                        >
                            +
                        </button>
                    </div>
                    <Button
                        onClick={handleAddToCart}
                        className="flex-1 h-12 text-base bg-gray-900 hover:bg-gray-800 text-white rounded-lg gap-2 shadow-lg hover:shadow-xl transition-all"
                    >
                        <ShoppingBag className="w-5 h-5" />
                        Add to Cart
                    </Button>
                </div>

                {/* Information Accordions */}
                <div className="mt-4 border-t border-gray-100">
                    <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="details">
                            <AccordionTrigger className="text-gray-800 hover:text-rose-600 hover:no-underline">
                                Product Details
                            </AccordionTrigger>
                            <AccordionContent>
                                <div className="text-gray-600 space-y-2 leading-relaxed">
                                    <p>Crafted with precision and care, this {product.category?.replace("-", " ")} features:</p>
                                    <ul className="list-disc pl-5 space-y-1">
                                        <li>Premium quality fabric ensuring comfort and durability.</li>
                                        <li>Intricate design details suitable for special occasions.</li>
                                        <li>Designed to offer a flattering fit for all body types.</li>
                                        <li>Colorfast and easy to maintain.</li>
                                    </ul>
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="care">
                            <AccordionTrigger className="text-gray-800 hover:text-rose-600 hover:no-underline">
                                Material & Care
                            </AccordionTrigger>
                            <AccordionContent>
                                <div className="text-gray-600 space-y-2 leading-relaxed">
                                    <p>To keep your garment looking its best:</p>
                                    <div className="grid grid-cols-2 gap-2 mt-2">
                                        <div className="flex items-center gap-2">
                                            <span className="w-1.5 h-1.5 bg-gray-400 rounded-full"></span>
                                            <span>Machine wash cold</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-1.5 h-1.5 bg-gray-400 rounded-full"></span>
                                            <span>Do not bleach</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-1.5 h-1.5 bg-gray-400 rounded-full"></span>
                                            <span>Tumble dry low</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-1.5 h-1.5 bg-gray-400 rounded-full"></span>
                                            <span>Iron on low heat</span>
                                        </div>
                                    </div>
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="shipping">
                            <AccordionTrigger className="text-gray-800 hover:text-rose-600 hover:no-underline">
                                Delivery & Returns
                            </AccordionTrigger>
                            <AccordionContent>
                                <div className="text-gray-600 space-y-3 leading-relaxed">
                                    <p><strong className="text-gray-900">Delivery:</strong> We ship within 24-48 hours. Expected delivery is 3-7 business days depending on your location.</p>
                                    <p><strong className="text-gray-900">Returns:</strong> Easy 7-day return policy. If you are not satisfied with your purchase, you can return it for a full refund or exchange. Items must be unworn and in original condition.</p>
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </div>

                {/* Features / Benefits (Re-styled below accordions) */}
                <div className="grid grid-cols-2 gap-4 pt-8 mt-4">
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <Truck className="w-5 h-5 text-gray-700" />
                        <div>
                            <p className="text-xs font-semibold text-gray-900 uppercase tracking-wide">Free Shipping</p>
                            <p className="text-[10px] text-gray-500">On orders over ₹999</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <ShieldCheck className="w-5 h-5 text-gray-700" />
                        <div>
                            <p className="text-xs font-semibold text-gray-900 uppercase tracking-wide">Secure Payment</p>
                            <p className="text-[10px] text-gray-500">100% encrypted</p>
                        </div>
                    </div>
                </div>

            </motion.div>
        </div>
    );
}
