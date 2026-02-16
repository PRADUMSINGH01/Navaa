"use client";

import React, { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";

const slides = [
    {
        id: 1,
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop",
        title: "New Collection 2024",
        subtitle: "Discover the latest trends in fashion",
        cta: "Shop Now",
    },
    {
        id: 2,
        image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2070&auto=format&fit=crop",
        title: "Summer Essentials",
        subtitle: "Elevate your style this season",
        cta: "Explore",
    },
    {
        id: 3,
        image: "https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=2071&auto=format&fit=crop",
        title: "Urban Elegance",
        subtitle: "Sophisticated looks for the city",
        cta: "View Collection",
    },
    {
        id: 4,
        image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=2070&auto=format&fit=crop",
        title: "Minimalist Vibes",
        subtitle: "Less is more with our new line",
        cta: "Shop Styles",
    },
    {
        id: 5,
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=2020&auto=format&fit=crop",
        title: "Denim Days",
        subtitle: "Timeless denim for every occasion",
        cta: "Find Your Fit",
    },
    {
        id: 6,
        image: "https://images.unsplash.com/photo-1529139574466-a302d27f60d0?q=80&w=2069&auto=format&fit=crop",
        title: "Accessories Edit",
        subtitle: "Complete your look with the perfect touches",
        cta: "Browse Accessories",
    },
];

export function HeroCarousel() {
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
        Autoplay({ delay: 5000, stopOnInteraction: false }),
    ]);
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

    const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
    const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

    const onInit = useCallback((emblaApi: any) => {
        setScrollSnaps(emblaApi.scrollSnapList());
    }, []);

    const onSelect = useCallback((emblaApi: any) => {
        setSelectedIndex(emblaApi.selectedScrollSnap());
    }, []);

    useEffect(() => {
        if (!emblaApi) return;

        onInit(emblaApi);
        onSelect(emblaApi);
        emblaApi.on("reInit", onInit);
        emblaApi.on("reInit", onSelect);
        emblaApi.on("select", onSelect);
    }, [emblaApi, onInit, onSelect]);

    return (
        <div className="relative group w-full overflow-hidden">
            <div className="overflow-hidden" ref={emblaRef}>
                <div className="flex">
                    {slides.map((slide) => (
                        <div
                            key={slide.id}
                            className="relative flex-[0_0_100%] min-w-0 aspect-[4/5] md:aspect-[21/9] lg:aspect-[21/9]"
                        >
                            <Image
                                src={slide.image}
                                alt={slide.title}
                                fill
                                className="object-cover"
                                priority={slide.id === 1}
                            />
                            <div className="absolute inset-0 bg-black/20 md:bg-black/10" />

                            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-4">
                                <h2 className="text-4xl md:text-6xl font-serif font-bold mb-4 drop-shadow-lg opacity-0 animate-fade-in-up"
                                    style={{ animationDelay: "200ms", animationFillMode: "forwards" }}>
                                    {slide.title}
                                </h2>
                                <p className="text-lg md:text-xl font-medium mb-8 drop-shadow-md opacity-0 animate-fade-in-up"
                                    style={{ animationDelay: "400ms", animationFillMode: "forwards" }}>
                                    {slide.subtitle}
                                </p>
                                <button className="px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-white/90 transition-all opacity-0 animate-fade-in-up"
                                    style={{ animationDelay: "600ms", animationFillMode: "forwards" }}>
                                    {slide.cta}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Navigation Arrows (Desktop) */}
            <button
                onClick={scrollPrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/20 backdrop-blur-md hover:bg-white text-white hover:text-black transition-all opacity-0 group-hover:opacity-100 hidden md:block"
                aria-label="Previous slide"
            >
                <ChevronLeft className="w-6 h-6" />
            </button>

            <button
                onClick={scrollNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/20 backdrop-blur-md hover:bg-white text-white hover:text-black transition-all opacity-0 group-hover:opacity-100 hidden md:block"
                aria-label="Next slide"
            >
                <ChevronRight className="w-6 h-6" />
            </button>

            {/* Pagination Dots */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                {scrollSnaps.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => emblaApi && emblaApi.scrollTo(index)}
                        className={cn(
                            "w-2 h-2 rounded-full transition-all duration-300",
                            index === selectedIndex ? "bg-white w-6" : "bg-white/50 hover:bg-white/80"
                        )}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
}
