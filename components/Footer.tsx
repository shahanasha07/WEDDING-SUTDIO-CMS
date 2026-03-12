import Link from "next/link";
import { FaInstagram, FaFacebookF, FaPinterestP, FaYoutube } from "react-icons/fa";
import { HiMail, HiPhone, HiLocationMarker } from "react-icons/hi";

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/gallery", label: "Gallery" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
];

const socialLinks = [
    { icon: FaInstagram, href: "#", label: "Instagram" },
    { icon: FaFacebookF, href: "#", label: "Facebook" },
    { icon: FaPinterestP, href: "#", label: "Pinterest" },
    { icon: FaYoutube, href: "#", label: "YouTube" },
];

export default function Footer() {
    return (
        <footer className="bg-primary-dark border-t border-card-border/50">
            <div className="container-width px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div>
                        <h3 className="text-2xl font-serif mb-4">
                            Eternal<span className="gold-gradient">Frames</span>
                        </h3>
                        <p className="text-text-muted text-sm leading-relaxed mb-6">
                            Capturing timeless moments of love, joy, and celebration. Every frame tells your unique story.
                        </p>
                        <div className="flex gap-3">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    aria-label={social.label}
                                    className="w-10 h-10 rounded-full bg-card-bg border border-card-border flex items-center justify-center text-text-muted hover:text-accent-gold hover:border-accent-gold transition-all duration-300"
                                >
                                    <social.icon size={16} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-serif mb-4 text-accent-gold">Quick Links</h4>
                        <ul className="space-y-3 list-none p-0 m-0">
                            {navLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-text-muted hover:text-text transition-colors duration-300 text-sm no-underline"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-lg font-serif mb-4 text-accent-gold">Services</h4>
                        <ul className="space-y-3 list-none p-0 m-0">
                            {["Wedding Photography", "Pre-Wedding Shoots", "Engagement Sessions", "Couple Portraits", "Event Coverage"].map(
                                (service) => (
                                    <li key={service}>
                                        <span className="text-text-muted text-sm">{service}</span>
                                    </li>
                                )
                            )}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-lg font-serif mb-4 text-accent-gold">Get In Touch</h4>
                        <div className="space-y-4">
                            <div className="flex items-start gap-3">
                                <HiMail className="text-accent-gold mt-1 shrink-0" size={18} />
                                <span className="text-text-muted text-sm">hello@eternalframes.com</span>
                            </div>
                            <div className="flex items-start gap-3">
                                <HiPhone className="text-accent-gold mt-1 shrink-0" size={18} />
                                <span className="text-text-muted text-sm">+1 (555) 123-4567</span>
                            </div>
                            <div className="flex items-start gap-3">
                                <HiLocationMarker className="text-accent-gold mt-1 shrink-0" size={18} />
                                <span className="text-text-muted text-sm">
                                    123 Photography Lane,<br />
                                    Creative District, CA 90210
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-16 pt-8 border-t border-card-border/50 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-text-muted text-xs">
                        © {new Date().getFullYear()} EternalFrames. All rights reserved.
                    </p>
                    <p className="text-text-muted text-xs">
                        Crafted with passion for capturing love stories
                    </p>
                </div>
            </div>
        </footer>
    );
}
