"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
    label?: string;
    title: string;
    description?: string;
    centered?: boolean;
}

export default function SectionHeading({
    label,
    title,
    description,
    centered = true,
}: SectionHeadingProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`mb-16 ${centered ? "text-center" : ""}`}
        >
            {label && (
                <span className="inline-block text-accent-gold uppercase tracking-[0.3em] text-sm font-medium mb-3">
                    {label}
                </span>
            )}
            <h2 className="mb-4">{title}</h2>
            <div className={`decorative-line ${!centered ? "mx-0" : ""}`} />
            {description && (
                <p className="mt-6 max-w-2xl text-text-muted text-lg leading-relaxed mx-auto">
                    {description}
                </p>
            )}
        </motion.div>
    );
}
