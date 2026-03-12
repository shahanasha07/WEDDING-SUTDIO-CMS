import type { Metadata } from "next";
import { client } from "@/lib/sanity";
import { galleryQuery } from "@/lib/queries";
import { JsonLd, organizationSchema, gallerySchema } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import GalleryGrid from "@/components/GalleryGrid";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Portfolio Gallery | EternalFrames Wedding Photography",
    description:
        "Browse our portfolio of stunning wedding photography — ceremonies, receptions, pre-wedding shoots, and editorial portraits.",
    openGraph: {
        title: "Wedding Photography Portfolio | EternalFrames",
        description: "A glimpse into the love stories we've captured.",
        images: ["/images/hero-gallery.png"],
    },
};

export default async function GalleryPage() {
    let images = [];

    try {
        const cmsImages = await client.fetch(galleryQuery);
        if (cmsImages && cmsImages.length > 0) images = cmsImages;
    } catch {
        // fallback
    }

    return (
        <>
            <JsonLd data={organizationSchema()} />
            <JsonLd data={gallerySchema()} />

            <PageHero
                label="Our Portfolio"
                title="Gallery"
                description="A glimpse into the love stories we've had the honor of capturing. Each image is a window into a moment of pure joy."
                backgroundImage="/images/hero-gallery.png"
            />

            <section className="section-padding">
                <div className="container-width">
                    {images.length > 0 ? (
                        <GalleryGrid images={images} />
                    ) : (
                        <div className="text-center py-20">
                            <div className="w-24 h-24 rounded-full bg-accent-gold/10 flex items-center justify-center mx-auto mb-6">
                                <span className="text-4xl">📸</span>
                            </div>
                            <h3 className="text-xl font-serif mb-3">Gallery Coming Soon</h3>
                            <p className="text-text-muted max-w-md mx-auto mb-8">
                                We&apos;re curating a stunning collection of our best work.
                                Add images through the CMS Studio to populate this gallery.
                            </p>
                            <Link href="/studio" className="btn-outline">
                                Open CMS Studio
                            </Link>
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}
