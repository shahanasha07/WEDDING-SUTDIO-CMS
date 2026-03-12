"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { urlFor } from "@/lib/sanity";
import { HiStar } from "react-icons/hi";
import type { SanityImageSource } from "@sanity/image-url";

interface TestimonialCardProps {
    name: string;
    role?: string;
    quote: string;
    image?: SanityImageSource;
    rating?: number;
    index?: number;
}

export default function TestimonialCard({
    name,
    role,
    quote,
    image,
    rating = 5,
    index = 0,
}: TestimonialCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="glass-card p-8 flex flex-col h-full"
        >
            {/* Stars */}
            <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                    <HiStar
                        key={i}
                        size={18}
                        className={i < rating ? "text-accent-gold" : "text-card-border"}
                    />
                ))}
            </div>

            {/* Quote */}
            <p className="text-text/90 text-sm leading-relaxed flex-1 italic mb-6">
                &ldquo;{quote}&rdquo;
            </p>

            {/* Author */}
            <div className="flex items-center gap-4 pt-4 border-t border-card-border/50">
                {image ? (
                    <Image
                        src={urlFor(image).width(80).height(80).url()}
                        alt={name}
                        width={48}
                        height={48}
                        className="rounded-full object-cover"
                    />
                ) : (
                    <div className="w-12 h-12 rounded-full bg-accent-gold/20 flex items-center justify-center">
                        <span className="text-accent-gold font-serif text-lg">
                            {name.charAt(0)}
                        </span>
                    </div>
                )}
                <div>
                    <p className="text-text font-medium text-sm">{name}</p>
                    {role && <p className="text-text-muted text-xs">{role}</p>}
                </div>
            </div>
        </motion.div>
    );
}
