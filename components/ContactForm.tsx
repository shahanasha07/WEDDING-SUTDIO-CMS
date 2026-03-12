"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { HiPaperAirplane } from "react-icons/hi";

export default function ContactForm() {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 4000);
    };

    return (
        <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card p-8 md:p-10 space-y-6"
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-text text-sm font-medium mb-2">
                        Your Name
                    </label>
                    <input
                        type="text"
                        required
                        placeholder="John & Jane"
                        className="w-full bg-bg border border-card-border rounded-xl px-4 py-3 text-text placeholder:text-text-muted/50 focus:outline-none focus:border-accent-gold transition-colors"
                    />
                </div>
                <div>
                    <label className="block text-text text-sm font-medium mb-2">
                        Email Address
                    </label>
                    <input
                        type="email"
                        required
                        placeholder="hello@example.com"
                        className="w-full bg-bg border border-card-border rounded-xl px-4 py-3 text-text placeholder:text-text-muted/50 focus:outline-none focus:border-accent-gold transition-colors"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-text text-sm font-medium mb-2">
                        Phone Number
                    </label>
                    <input
                        type="tel"
                        placeholder="+1 (555) 123-4567"
                        className="w-full bg-bg border border-card-border rounded-xl px-4 py-3 text-text placeholder:text-text-muted/50 focus:outline-none focus:border-accent-gold transition-colors"
                    />
                </div>
                <div>
                    <label className="block text-text text-sm font-medium mb-2">
                        Wedding Date
                    </label>
                    <input
                        type="date"
                        className="w-full bg-bg border border-card-border rounded-xl px-4 py-3 text-text placeholder:text-text-muted/50 focus:outline-none focus:border-accent-gold transition-colors"
                    />
                </div>
            </div>

            <div>
                <label className="block text-text text-sm font-medium mb-2">
                    Service Interested In
                </label>
                <select className="w-full bg-bg border border-card-border rounded-xl px-4 py-3 text-text focus:outline-none focus:border-accent-gold transition-colors">
                    <option value="">Select a service</option>
                    <option value="wedding">Wedding Photography</option>
                    <option value="pre-wedding">Pre-Wedding Shoot</option>
                    <option value="engagement">Engagement Session</option>
                    <option value="portrait">Couple Portraits</option>
                    <option value="event">Event Coverage</option>
                </select>
            </div>

            <div>
                <label className="block text-text text-sm font-medium mb-2">
                    Tell Us About Your Day
                </label>
                <textarea
                    rows={5}
                    placeholder="Share your vision, venue details, and anything else you'd like us to know..."
                    className="w-full bg-bg border border-card-border rounded-xl px-4 py-3 text-text placeholder:text-text-muted/50 focus:outline-none focus:border-accent-gold transition-colors resize-none"
                />
            </div>

            <button
                type="submit"
                className="btn-primary w-full justify-center text-base"
            >
                {submitted ? (
                    "Thank you! We'll be in touch ✨"
                ) : (
                    <>
                        Send Message <HiPaperAirplane size={18} />
                    </>
                )}
            </button>
        </motion.form>
    );
}
