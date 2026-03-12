"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface PageHeroProps {
    label: string;
    title: string;
    description?: string;
    backgroundImage: string;
}

export default function PageHero({
    label,
    title,
    description,
    backgroundImage,
}: PageHeroProps) {
    return (
        <section className="relative pt-32 pb-20 min-h-[70vh] flex items-end overflow-hidden">
            {/* Background Image */}
            <Image
                src={backgroundImage}
                alt={title}
                fill
                priority
                quality={85}
                sizes="100vw"
                className="object-cover"
            />

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-bg/70 to-bg/40" />
            <div className="absolute inset-0 bg-primary-dark/40" />

            {/* Decorative elements */}
            <div className="absolute top-20 left-10 w-72 h-72 bg-accent-gold/5 rounded-full blur-3xl" />
            <div className="absolute bottom-10 right-10 w-56 h-56 bg-accent/5 rounded-full blur-3xl" />

            {/* Content */}
            <div className="relative z-10 container-width px-6 w-full">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="text-center max-w-3xl mx-auto"
                >
                    <span className="inline-block text-accent-gold uppercase tracking-[0.3em] text-sm font-medium mb-3">
                        {label}
                    </span>
                    <div className="decorative-line" />
                    <h1 className="mt-4 mb-4">{title}</h1>
                    {description && (
                        <p className="text-text-muted text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
                            {description}
                        </p>
                    )}
                </motion.div>
            </div>
        </section>
    );
}
