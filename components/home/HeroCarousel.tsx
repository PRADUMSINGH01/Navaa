"use client";

import React, { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";

const slides = [
    {
        id: 1,
        title: "Traditional Elegance",
        subtitle: "The finest hand-picked Kurties for your daily statement",
        cta: "Shop Kurties",
        link: "/shop?category=Kurti",
        gradient: "from-on-surface/80 via-on-surface/40 to-transparent",
        bg: "bg-gradient-to-br from-surface-container-low to-background",
        image: "/images/banners/banner_kurti.png",
    },
    {
        id: 2,
        title: "Campus Ready",
        subtitle: "Breathable and airy college student kurties",
        cta: "Explore College Wear",
        link: "/shop?tags=College%20Wear",
        gradient: "from-on-surface/80 via-on-surface/40 to-transparent",
        bg: "bg-surface-container-lowest",
        image: "/images/banners/banner_college.png",
    },
    {
        id: 3,
        title: "Effortless Bottoms",
        subtitle: "Pants and plazos tailored for all-day comfort",
        cta: "View Bottoms",
        link: "/shop?category=Pant",
        gradient: "from-on-surface/80 via-on-surface/40 to-transparent",
        bg: "bg-surface-container-low",
        image: "/images/banners/banner_bottoms.png",
    },
    {
        id: 4,
        title: "Modern Shirts",
        subtitle: "Sophisticated ethnic shirts for the modern wardrobe",
        cta: "Shop Shirts",
        link: "/shop?category=Shirt",
        gradient: "from-on-surface/80 via-on-surface/40 to-transparent",
        bg: "bg-background",
        image: "/images/banners/banner_shirt.png",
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
                            className={cn(
                                "relative flex-[0_0_100%] min-w-0 aspect-[4/5] md:aspect-[21/9] lg:aspect-[2.4/1]",
                                slide.bg
                            )}
                        >
                            {slide.image && (
                                <Image 
                                    src={slide.image}
                                    alt={slide.title}
                                    fill
                                    className="object-cover"
                                    priority={slide.id === 1}
                                />
                            )}
                            
                            {/* Decorative pattern */}
                            <div className="absolute inset-0 opacity-[0.03]"
                                style={{
                                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                                }}
                            />

                            {/* Gradient overlay */}
                            <div className={cn("absolute inset-0 bg-gradient-to-r", slide.gradient)} />

                            <div className="absolute inset-0 flex flex-col items-center md:items-start justify-center text-center md:text-left px-8 md:px-20 lg:px-28">
                                <div className="max-w-xl">
                                    <p className="text-rose-200 md:text-rose-400 text-xs font-bold uppercase tracking-[0.3em] mb-4 opacity-0 animate-fade-in-up"
                                        style={{ animationDelay: "100ms", animationFillMode: "forwards" }}>
                                        Navaa Store
                                    </p>
                                    <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white md:text-on-surface mb-4 leading-[1.1] opacity-0 animate-fade-in-up"
                                        style={{ animationDelay: "250ms", animationFillMode: "forwards" }}>
                                        {slide.title}
                                    </h2>
                                    <p className="text-base md:text-lg text-white/80 md:text-on-surface/70 font-light mb-8 max-w-md opacity-0 animate-fade-in-up"
                                        style={{ animationDelay: "400ms", animationFillMode: "forwards" }}>
                                        {slide.subtitle}
                                    </p>
                                    <Link
                                        href={slide.link}
                                        className="inline-block px-8 py-3.5 bg-gradient-to-r from-primary to-primary-container text-white text-sm font-semibold uppercase tracking-widest rounded-full hover:opacity-90 transition-all opacity-0 animate-fade-in-up hover:scale-105 duration-300 shadow-none border-0"
                                        style={{ animationDelay: "550ms", animationFillMode: "forwards" }}
                                    >
                                        {slide.cta}
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Navigation Arrows */}
            <button
                onClick={scrollPrev}
                className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-surface-container-lowest/90 backdrop-blur-sm border hairline-ghost-border shadow-md hover:bg-surface-container-lowest text-on-surface hover:text-primary transition-all opacity-0 group-hover:opacity-100 hidden md:flex items-center justify-center z-10"
                aria-label="Previous slide"
            >
                <ChevronLeft className="w-5 h-5" />
            </button>

            <button
                onClick={scrollNext}
                className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-surface-container-lowest/90 backdrop-blur-sm border hairline-ghost-border shadow-md hover:bg-surface-container-lowest text-on-surface hover:text-primary transition-all opacity-0 group-hover:opacity-100 hidden md:flex items-center justify-center z-10"
                aria-label="Next slide"
            >
                <ChevronRight className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2.5 z-10">
                {scrollSnaps.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => emblaApi && emblaApi.scrollTo(index)}
                        className={cn(
                            "h-2 rounded-full transition-all duration-300",
                            index === selectedIndex
                                ? "bg-primary w-8 shadow-sm"
                                : "bg-on-surface/20 w-2 hover:bg-on-surface/40"
                        )}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
}
