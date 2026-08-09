"use client";

import Image from "next/image";
import { useState } from "react";

interface GalleryProps {
  primaryImage: string;
  images: string[];
  alt?: string;
}

/**
 * Image gallery component:
 * - Large hero/primary image (aspect-video)
 * - Grid of clickable thumbnails below
 * - Clicking a thumbnail swaps it into the primary view
 */
export default function Gallery({ primaryImage, images, alt = "Gallery image" }: GalleryProps) {
  const allImages = [primaryImage, ...images.filter((img) => img !== primaryImage)];
  const [activeImage, setActiveImage] = useState(primaryImage);

  return (
    <div className="space-y-3">
      {/* Primary large image */}
      <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-gray-100">
        <Image
          src={activeImage}
          fill
          className="object-cover transition-opacity duration-300"
          alt={alt}
          quality={100}
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 100vw, 50vw"
        />
      </div>

      {/* Thumbnail grid — only show if multiple images */}
      {allImages.length > 1 && (
        <div className="grid grid-cols-4 gap-2">
          {allImages.map((img, index) => (
            <button
              key={index}
              onClick={() => setActiveImage(img)}
              className={`relative aspect-video rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                activeImage === img
                  ? "border-violet-500 ring-2 ring-violet-500/30"
                  : "border-transparent hover:border-violet-300"
              }`}
            >
              <Image
                src={img}
                fill
                className="object-cover"
                alt={`${alt} ${index + 1}`}
                sizes="(max-width: 768px) 25vw, 12vw"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
