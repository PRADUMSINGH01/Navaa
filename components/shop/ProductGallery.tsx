"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

interface ProductGalleryProps {
  images: string[];
  name: string;
}

export function ProductGallery({ images, name }: ProductGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [showZoom, setShowZoom] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const imageRef = useRef<HTMLDivElement>(null);

  // Ensure we have at least one image
  const displayImages = images.length > 0 ? images : ["/placeholder.jpg"];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageRef.current) return;
    const { left, top, width, height } = imageRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setMousePosition({ x, y });
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Main Image Area */}
      <div
        ref={imageRef}
        className="relative aspect-[3/4] w-full overflow-hidden rounded-[24px] cursor-crosshair group bg-surface-container-lowest border hairline-ghost-border"
        onMouseEnter={() => setShowZoom(true)}
        onMouseLeave={() => setShowZoom(false)}
        onMouseMove={handleMouseMove}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedImage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="w-full h-full relative"
          >
            <Image
              src={displayImages[selectedImage]}
              alt={`${name} - View ${selectedImage + 1}`}
              fill
              quality={100}
              className="object-cover"
              priority
            />
          </motion.div>
        </AnimatePresence>

        {/* Zoom Lens / Magnifier Effect */}
        {showZoom && (
          <div
            className="absolute inset-0 pointer-events-none hidden md:block"
            style={{
              backgroundImage: `url(${displayImages[selectedImage]})`,
              backgroundPosition: `${mousePosition.x}% ${mousePosition.y}%`,
              backgroundSize: "200%",
            }}
          />
        )}
      </div>

      {/* Thumbnails */}
      <div className="grid grid-cols-4 gap-4">
        {displayImages.map((img, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedImage(idx)}
            className={cn(
              "relative aspect-[3/4] overflow-hidden rounded-xl transition-all duration-300 border hairline-ghost-border",
              selectedImage === idx
                ? "ring-2 ring-primary border-transparent opacity-100 ambient-shadow scale-[1.02]"
                : "opacity-60 hover:opacity-100 hover:scale-[1.02]"
            )}
          >
            <Image
              src={img}
              alt={`${name} thumbnail ${idx + 1}`}
              fill
              quality={80}
              className="object-cover"
            />
          </button>
        ))}

        {/* Fill empty spots if less than 4 images, optional visual balance */}
        {Array.from({ length: Math.max(0, 4 - displayImages.length) }).map((_, i) => (
          <div key={`empty-${i}`} className="bg-transparent" />
        ))}
      </div>
    </div>
  );
}
