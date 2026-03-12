import type { Metadata } from "next";
import { JsonLd, organizationSchema } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { HiMail, HiPhone, HiLocationMarker, HiClock } from "react-icons/hi";

export const metadata: Metadata = {
    title: "Contact Us | EternalFrames Wedding Photography",
    description:
        "Get in touch with EternalFrames for wedding photography inquiries, bookings, and available dates. We serve local and destination weddings.",
    openGraph: {
        title: "Contact EternalFrames",
        description: "Ready to book your session or have questions? Let's talk.",
        images: ["/images/hero-contact.png"],
    },
};

const contactInfo = [
    {
        icon: HiMail,
        title: "Email Us",
        primary: "hello@eternalframes.com",
        secondary: "bookings@eternalframes.com",
    },
    {
        icon: HiPhone,
        title: "Call Us",
        primary: "+1 (555) 123-4567",
        secondary: "Mon-Sat, 9am-7pm",
    },
    {
        icon: HiLocationMarker,
        title: "Visit Us",
        primary: "123 Photography Lane",
        secondary: "Creative District, CA 90210",
    },
    {
        icon: HiClock,
        title: "Working Hours",
        primary: "Mon–Sat: 9:00 AM – 7:00 PM",
        secondary: "Sunday: By Appointment",
    },
];

export default function ContactPage() {
    return (
        <>
            <JsonLd data={organizationSchema()} />

            <PageHero
                label="Get In Touch"
                title="Let's Create Magic"
                description="Ready to book your session or have questions? We'd love to hear from you. Fill out the form below and we'll get back to you within 24 hours."
                backgroundImage="/images/hero-contact.png"
            />

            <section className="section-padding">
                <div className="container-width">
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
                        {/* Form */}
                        <div className="lg:col-span-3">
                            <ContactForm />
                        </div>

                        {/* Info */}
                        <div className="lg:col-span-2 space-y-6">
                            {contactInfo.map((info, i) => (
                                <div key={i} className="glass-card p-6 flex items-start gap-4">
                                    <div className="w-12 h-12 shrink-0 rounded-xl bg-accent-gold/10 flex items-center justify-center">
                                        <info.icon size={22} className="text-accent-gold" />
                                    </div>
                                    <div>
                                        <h4 className="text-text font-medium mb-1 text-sm">
                                            {info.title}
                                        </h4>
                                        <p className="text-text text-sm">{info.primary}</p>
                                        <p className="text-text-muted text-xs">{info.secondary}</p>
                                    </div>
                                </div>
                            ))}

                            {/* Map placeholder */}
                            <div className="glass-card overflow-hidden">
                                <div className="h-48 bg-gradient-to-br from-primary-light to-primary flex items-center justify-center relative">
                                    <div className="text-center">
                                        <HiLocationMarker
                                            size={40}
                                            className="text-accent-gold mx-auto mb-2"
                                        />
                                        <p className="text-text-muted text-sm">Interactive Map</p>
                                        <p className="text-text-muted text-xs">
                                            Creative District, CA 90210
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
