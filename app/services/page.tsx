import type { Metadata } from "next";
import { client } from "@/lib/sanity";
import { servicesQuery } from "@/lib/queries";
import { fallbackServices } from "@/lib/data";
import { JsonLd, organizationSchema, serviceSchema } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Services & Packages | EternalFrames Wedding Photography",
    description:
        "Explore our wedding photography packages — from pre-wedding shoots to full-day coverage. We offer personalized services to match your vision.",
    openGraph: {
        title: "Photography Packages | EternalFrames",
        description: "Flexible photography packages designed for every love story.",
        images: ["/images/hero-services.png"],
    },
};

export default async function ServicesPage() {
    let services = fallbackServices;

    try {
        const cmsServices = await client.fetch(servicesQuery);
        if (cmsServices && cmsServices.length > 0) services = cmsServices;
    } catch {
        // fallback
    }

    return (
        <>
            <JsonLd data={organizationSchema()} />
            <JsonLd data={serviceSchema(services)} />

            <PageHero
                label="What We Offer"
                title="Our Packages"
                description="Every love story is unique. That's why we offer flexible packages to perfectly match your vision, style, and budget."
                backgroundImage="/images/hero-services.png"
            />

            <section className="section-padding">
                <div className="container-width">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, i) => (
                            <ServiceCard
                                key={service._id}
                                title={service.title}
                                description={service.description}
                                image={service.image}
                                features={service.features}
                                price={service.price}
                                index={i}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section-padding bg-bg-light">
                <div className="container-width text-center">
                    <h2 className="mb-4">Can&apos;t Find What You Need?</h2>
                    <p className="text-text-muted text-lg max-w-2xl mx-auto mb-8">
                        We create custom packages tailored to your specific needs.
                        Let&apos;s discuss your perfect photography experience.
                    </p>
                    <Link href="/contact" className="btn-primary">
                        Get a Custom Quote
                    </Link>
                </div>
            </section>
        </>
    );
}
