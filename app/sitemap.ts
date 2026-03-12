import { MetadataRoute } from "next";
import { client } from "@/lib/sanity";
import { postsQuery } from "@/lib/queries";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://eternalframes.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const staticPages = [
        { url: SITE_URL, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 1.0 },
        { url: `${SITE_URL}/about`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.8 },
        { url: `${SITE_URL}/services`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.9 },
        { url: `${SITE_URL}/gallery`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.9 },
        { url: `${SITE_URL}/blog`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.7 },
        { url: `${SITE_URL}/contact`, lastModified: new Date(), changeFrequency: "yearly" as const, priority: 0.7 },
    ];

    let blogPages: MetadataRoute.Sitemap = [];
    try {
        const posts = await client.fetch(postsQuery);
        if (posts && posts.length > 0) {
            blogPages = posts.map((post: { slug: { current: string }; publishedAt?: string }) => ({
                url: `${SITE_URL}/blog/${post.slug.current}`,
                lastModified: post.publishedAt ? new Date(post.publishedAt) : new Date(),
                changeFrequency: "monthly" as const,
                priority: 0.6,
            }));
        }
    } catch {
        // fallback – no blog pages in sitemap
    }

    return [...staticPages, ...blogPages];
}
