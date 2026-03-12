"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { urlFor } from "@/lib/sanity";
import { HiArrowRight, HiCalendar } from "react-icons/hi";
import type { SanityImageSource } from "@sanity/image-url";

interface BlogCardProps {
    title: string;
    slug: string;
    excerpt?: string;
    mainImage?: SanityImageSource;
    publishedAt?: string;
    author?: string;
    index?: number;
}

export default function BlogCard({
    title,
    slug,
    excerpt,
    mainImage,
    publishedAt,
    author,
    index = 0,
}: BlogCardProps) {
    const formattedDate = publishedAt
        ? new Date(publishedAt).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
        })
        : null;

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
        >
            <Link
                href={`/blog/${slug}`}
                className="glass-card overflow-hidden hover-lift group block no-underline"
            >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                    {mainImage ? (
                        <Image
                            src={urlFor(mainImage).width(600).height(400).url()}
                            alt={title}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                            unoptimized
                        />
                    ) : (
                        <div className="w-full h-full bg-gradient-to-br from-primary-light to-primary flex items-center justify-center">
                            <span className="text-accent-gold text-5xl font-serif opacity-30">✦</span>
                        </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-card-bg/60 to-transparent" />
                </div>

                {/* Content */}
                <div className="p-6">
                    {/* Meta */}
                    <div className="flex items-center gap-4 mb-3 text-xs text-text-muted">
                        {formattedDate && (
                            <span className="flex items-center gap-1">
                                <HiCalendar size={14} className="text-accent-gold" />
                                {formattedDate}
                            </span>
                        )}
                        {author && <span>by {author}</span>}
                    </div>

                    <h3 className="text-lg font-serif text-text mb-3 group-hover:text-accent-gold transition-colors">
                        {title}
                    </h3>
                    {excerpt && (
                        <p className="text-text-muted text-sm line-clamp-2 leading-relaxed mb-4">
                            {excerpt}
                        </p>
                    )}

                    <span className="inline-flex items-center gap-2 text-accent-gold text-sm font-medium group-hover:gap-3 transition-all duration-300">
                        Read More <HiArrowRight size={14} />
                    </span>
                </div>
            </Link>
        </motion.div>
    );
}
