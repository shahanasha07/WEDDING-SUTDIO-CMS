"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";

interface HeroSectionProps {
    title: string;
    subtitle: string;
    ctaText?: string;
    ctaLink?: string;
    showSecondary?: boolean;
    secondaryText?: string;
    secondaryLink?: string;
    backgroundImage: string
}

export default function HeroSection({
    title,
    subtitle,
    ctaText = "View Our Work",
    ctaLink = "/gallery",
    showSecondary = true,
    secondaryText = "Book a Session",
    secondaryLink = "/contact",
    backgroundImage,
}: HeroSectionProps) {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <Image
                src={backgroundImage}
                alt="Hero background"
                fill
                priority
                className="object-cover"
                sizes="100vw"
            />
            {/* Gradient background overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary-dark/60 via-bg/90 to-primary/50" />

            {/* Decorative elements */}
            <div className="absolute top-20 left-10 w-72 h-72 bg-accent-gold/5 rounded-full blur-3xl" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

            {/* Decorative border frame */}
            <div className="absolute inset-8 md:inset-16 border border-accent-gold/10 rounded-3xl pointer-events-none" />

            <div className="relative z-10 text-center max-w-4xl px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-6"
                >
                    <span className="inline-block text-accent-gold uppercase tracking-[0.3em] text-sm font-medium mb-4">
                        Wedding Photography
                    </span>
                    <div className="decorative-line" />
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-text mb-6"
                >
                    {title.split(" ").map((word, i) =>
                        i % 3 === 1 ? (
                            <span key={i} className="gold-gradient">
                                {word}{" "}
                            </span>
                        ) : (
                            <span key={i}>{word} </span>
                        )
                    )}
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-text-muted text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
                >
                    {subtitle}
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center"
                >
                    <Link href={ctaLink} className="btn-primary">
                        {ctaText}
                    </Link>
                    {showSecondary && (
                        <Link href={secondaryLink} className="btn-outline">
                            {secondaryText}
                        </Link>
                    )}
                </motion.div>
            </div>

            {/* Bottom fade */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-bg to-transparent" />
        </section>
    );
}
