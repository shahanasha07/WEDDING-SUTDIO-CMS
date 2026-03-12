"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { urlFor } from "@/lib/sanity";
import type { SanityImageSource } from "@sanity/image-url";

interface GalleryItem {
    _id: string;
    title: string;
    image: SanityImageSource;
    category?: string;
}

interface GalleryGridProps {
    images: GalleryItem[];
}

export default function GalleryGrid({ images }: GalleryGridProps) {
    return (
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {images.map((item, index) => (
                <motion.div
                    key={item._id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: (index % 6) * 0.08 }}
                    className="relative group break-inside-avoid rounded-2xl overflow-hidden cursor-pointer"
                >
                    <Image
                        src={urlFor(item.image).width(800).height(600).url()}
                        alt={item.title}
                        width={800}
                        height={600}
                        className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                        unoptimized
                    />
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end">
                        <div className="p-6 w-full">
                            <p className="text-text font-serif text-lg">{item.title}</p>
                            {item.category && (
                                <span className="text-accent-gold text-sm uppercase tracking-wider">
                                    {item.category.replace("-", " ")}
                                </span>
                            )}
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
    );
}
