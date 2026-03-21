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
                    <span className="text-xs font-bold text-primary tracking-widest uppercase bg-primary-container/20 px-3 py-1 rounded-full border hairline-ghost-border">
                        {product.category?.replace("-", " ")}
                    </span>
                </div>

                {/* Title */}
                <h1 className="text-4xl md:text-5xl font-serif font-medium text-on-surface leading-tight mb-2 tracking-[-0.02em]">
                    {product.name}
                </h1>

                {/* Rating Mockup */}
                <div className="flex items-center gap-2 mb-6">
                    <div className="flex text-primary">
                        <Star className="w-4 h-4 fill-current" />
                        <Star className="w-4 h-4 fill-current" />
                        <Star className="w-4 h-4 fill-current" />
                        <Star className="w-4 h-4 fill-current" />
                        <Star className="w-4 h-4 fill-current text-on-surface/20 relative" />
                    </div>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-4 mb-8 border-b hairline-ghost-border pb-8">
                    <span className="text-3xl font-serif font-medium text-on-surface">
                        ₹{numPrice.toLocaleString("en-IN")}
                    </span>
                    {numOriginal > numPrice && (
                        <>
                            <span className="text-xl text-on-surface/40 line-through decoration-outline-variant">
                                ₹{numOriginal.toLocaleString("en-IN")}
                            </span>
                            <span className="text-xs font-bold text-on-surface bg-primary-container/20 px-2.5 py-1 rounded-full border hairline-ghost-border">
                                Save {discount}%
                            </span>
                        </>
                    )}
                </div>

                {/* Description */}
                <div className="prose prose-sm text-on-surface/80 mb-8 max-w-none font-sans">
                    <p className="leading-relaxed tracking-[0.01em]">
                        {product.description || "Experience the elegance of traditional craftsmanship with this diverse piece. Perfect for festive occasions or casual chic, it combines comfort with style."}
                    </p>
                </div>

                {/* Size Selector Mockup */}
                <div className="mb-8">
                    <div className="flex justify-between items-center mb-3">
                        <span className="text-xs font-bold font-sans uppercase tracking-widest text-on-surface/70">Select Size</span>
                        <Dialog>
                            <DialogTrigger asChild>
                                <button className="text-[11px] font-bold text-primary uppercase tracking-wider hover:opacity-80 transition-opacity">Size Chart</button>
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
                                    "w-12 h-12 rounded-lg flex items-center justify-center font-bold font-sans transition-all text-sm border",
                                    selectedSize === size
                                        ? "border-primary bg-primary text-surface-container-lowest ambient-shadow scale-105"
                                        : "hairline-ghost-border bg-surface-container-lowest text-on-surface hover:border-primary/30"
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
                    <div className="flex items-center border hairline-ghost-border rounded-lg overflow-hidden bg-surface-container-lowest">
                        <button
                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                            className="w-12 h-12 flex items-center justify-center text-on-surface hover:bg-surface-container-low transition-colors"
                        >
                            -
                        </button>
                        <div className="w-10 h-10 flex items-center justify-center font-bold text-on-surface border-x hairline-ghost-border">
                            {quantity}
                        </div>
                        <button
                            onClick={() => setQuantity(quantity + 1)}
                            className="w-12 h-12 flex items-center justify-center text-on-surface hover:bg-surface-container-low transition-colors"
                        >
                            +
                        </button>
                    </div>
                    <Button
                        variant="default"
                        onClick={handleAddToCart}
                        className="flex-1 h-12 text-base rounded-lg gap-2 shadow-sm hover:ambient-shadow hover:scale-[1.01] transition-all"
                    >
                        <ShoppingBag className="w-5 h-5" />
                        Add to Cart
                    </Button>
                </div>

                {/* Information Accordions */}
                <div className="mt-4 border-t hairline-ghost-border">
                    <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="details" className="border-b hairline-ghost-border">
                            <AccordionTrigger className="text-on-surface hover:text-primary hover:no-underline font-serif">
                                Product Details
                            </AccordionTrigger>
                            <AccordionContent>
                                <div className="text-on-surface/80 space-y-2 leading-relaxed font-sans text-sm">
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
                        <AccordionItem value="care" className="border-b hairline-ghost-border">
                            <AccordionTrigger className="text-on-surface hover:text-primary hover:no-underline font-serif">
                                Material & Care
                            </AccordionTrigger>
                            <AccordionContent>
                                <div className="text-on-surface/80 space-y-2 leading-relaxed font-sans text-sm">
                                    <p>To keep your garment looking its best:</p>
                                    <div className="grid grid-cols-2 gap-2 mt-2">
                                        <div className="flex items-center gap-2">
                                            <span className="w-1.5 h-1.5 bg-on-surface/40 rounded-full"></span>
                                            <span>Machine wash cold</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-1.5 h-1.5 bg-on-surface/40 rounded-full"></span>
                                            <span>Do not bleach</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-1.5 h-1.5 bg-on-surface/40 rounded-full"></span>
                                            <span>Tumble dry low</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-1.5 h-1.5 bg-on-surface/40 rounded-full"></span>
                                            <span>Iron on low heat</span>
                                        </div>
                                    </div>
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="shipping" className="border-b hairline-ghost-border">
                            <AccordionTrigger className="text-on-surface hover:text-primary hover:no-underline font-serif">
                                Delivery & Returns
                            </AccordionTrigger>
                            <AccordionContent>
                                <div className="text-on-surface/80 space-y-3 leading-relaxed font-sans text-sm">
                                    <p><strong className="text-on-surface font-semibold">Delivery:</strong> We ship within 24-48 hours. Expected delivery is 3-7 business days depending on your location.</p>
                                    <p><strong className="text-on-surface font-semibold">Returns:</strong> Easy 7-day return policy. If you are not satisfied with your purchase, you can return it for a full refund or exchange. Items must be unworn and in original condition.</p>
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </div>

                {/* Features / Benefits (Re-styled below accordions) */}
                <div className="grid grid-cols-2 gap-4 pt-8 mt-4">
                    <div className="flex items-center gap-3 p-3 bg-surface-container-lowest border hairline-ghost-border rounded-lg ambient-shadow-sm">
                        <Truck className="w-5 h-5 text-on-surface" />
                        <div>
                            <p className="text-xs font-bold font-sans text-on-surface uppercase tracking-[0.1em]">Free Shipping</p>
                            <p className="text-[10px] text-on-surface/60 font-medium">On orders over ₹999</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-surface-container-lowest border hairline-ghost-border rounded-lg ambient-shadow-sm">
                        <ShieldCheck className="w-5 h-5 text-on-surface" />
                        <div>
                            <p className="text-xs font-bold font-sans text-on-surface uppercase tracking-[0.1em]">Secure Checkout</p>
                            <p className="text-[10px] text-on-surface/60 font-medium">100% encrypted</p>
                        </div>
                    </div>
                </div>

            </motion.div>
        </div>
    );
}
