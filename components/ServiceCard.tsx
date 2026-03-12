"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { urlFor } from "@/lib/sanity";
import { HiCheck } from "react-icons/hi";
import type { SanityImageSource } from "@sanity/image-url";

interface ServiceCardProps {
    title: string;
    description: string;
    image?: SanityImageSource;
    features?: string[];
    price?: string;
    index?: number;
}

export default function ServiceCard({
    title,
    description,
    image,
    features,
    price,
    index = 0,
}: ServiceCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="glass-card overflow-hidden hover-lift group"
        >
            {/* Image */}
            <div className="relative h-64 overflow-hidden">
                {image ? (
                    <Image
                        src={urlFor(image).width(600).height(400).url()}
                        alt={title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                ) : (
                    <div className="w-full h-full bg-gradient-to-br from-primary-light to-primary flex items-center justify-center">
                        <span className="text-accent-gold text-6xl font-serif opacity-30">
                            {title.charAt(0)}
                        </span>
                    </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-card-bg/80 to-transparent" />
                {price && (
                    <div className="absolute bottom-4 right-4 bg-accent-gold/90 text-primary-dark px-4 py-1.5 rounded-full text-sm font-bold">
                        From {price}
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="p-6">
                <h3 className="text-xl font-serif text-text mb-3">{title}</h3>
                <p className="text-text-muted text-sm leading-relaxed mb-4">{description}</p>
                {features && features.length > 0 && (
                    <ul className="space-y-2 list-none p-0 m-0">
                        {features.slice(0, 4).map((feature, i) => (
                            <li key={i} className="flex items-center gap-2 text-sm text-text-muted">
                                <HiCheck className="text-accent-gold shrink-0" size={16} />
                                {feature}
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </motion.div>
    );
}
