/* ===========================
   JSON-LD Schema Markup Helpers
   =========================== */

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://eternalframes.com";

export function organizationSchema() {
    return {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "@id": `${SITE_URL}/#business`,
        name: "EternalFrames Wedding Photography",
        description:
            "Premium wedding photography studio specializing in timeless, artistic documentation of love stories.",
        url: SITE_URL,
        telephone: "+1-555-123-4567",
        email: "hello@eternalframes.com",
        address: {
            "@type": "PostalAddress",
            streetAddress: "123 Photography Lane",
            addressLocality: "Creative District",
            addressRegion: "CA",
            postalCode: "90210",
            addressCountry: "US",
        },
        openingHoursSpecification: [
            {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                opens: "09:00",
                closes: "19:00",
            },
        ],
        priceRange: "$$",
        image: `${SITE_URL}/images/hero-home.png`,
        sameAs: [],
    };
}

export function serviceSchema(services: { title: string; description: string; price?: string }[]) {
    return {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Wedding Photography Services",
        itemListElement: services.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
                "@type": "Service",
                name: s.title,
                description: s.description,
                provider: {
                    "@type": "LocalBusiness",
                    name: "EternalFrames Wedding Photography",
                },
                ...(s.price && {
                    offers: {
                        "@type": "Offer",
                        price: s.price.replace(/[^0-9.]/g, ""),
                        priceCurrency: "USD",
                        priceSpecification: {
                            "@type": "UnitPriceSpecification",
                            price: s.price.replace(/[^0-9.]/g, ""),
                            priceCurrency: "USD",
                            unitText: "starting from",
                        },
                    },
                }),
            },
        })),
    };
}

export function blogPostSchema(post: {
    title: string;
    slug: string;
    excerpt?: string;
    publishedAt?: string;
    author?: string;
    mainImageUrl?: string;
}) {
    return {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description: post.excerpt || "",
        url: `${SITE_URL}/blog/${post.slug}`,
        datePublished: post.publishedAt || new Date().toISOString(),
        author: {
            "@type": "Person",
            name: post.author || "EternalFrames",
        },
        publisher: {
            "@type": "Organization",
            name: "EternalFrames Wedding Photography",
            logo: {
                "@type": "ImageObject",
                url: `${SITE_URL}/images/hero-home.png`,
            },
        },
        ...(post.mainImageUrl && {
            image: post.mainImageUrl,
        }),
    };
}

export function gallerySchema() {
    return {
        "@context": "https://schema.org",
        "@type": "ImageGallery",
        name: "EternalFrames Wedding Photography Gallery",
        description:
            "A curated collection of stunning wedding photography — ceremonies, portraits, pre-wedding shoots, and more.",
        url: `${SITE_URL}/gallery`,
        creator: {
            "@type": "Organization",
            name: "EternalFrames Wedding Photography",
        },
    };
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
    );
}
