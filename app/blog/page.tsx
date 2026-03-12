import type { Metadata } from "next";
import { client } from "@/lib/sanity";
import { postsQuery } from "@/lib/queries";
import { fallbackPosts } from "@/lib/data";
import { JsonLd, organizationSchema } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import BlogCard from "@/components/BlogCard";

export const metadata: Metadata = {
    title: "Blog & Stories | EternalFrames Wedding Photography",
    description:
        "Read our blog for wedding photography tips, behind-the-scenes stories, vendor recommendations, and inspiration for your big day.",
    openGraph: {
        title: "Wedding Tips & Stories | EternalFrames Blog",
        description: "Insights from our years of capturing beautiful love stories.",
        images: ["/images/hero-blog.png"],
    },
};

export default async function BlogPage() {
    let posts = fallbackPosts;

    try {
        const cmsPosts = await client.fetch(postsQuery);
        if (cmsPosts && cmsPosts.length > 0) posts = cmsPosts;
    } catch {
        // fallback
    }

    // Generate ItemList schema for blog posts
    const blogListSchema = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        itemListElement: posts.map((post, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://eternalframes.com"}/blog/${post.slug.current}`,
        })),
    };

    return (
        <>
            <JsonLd data={organizationSchema()} />
            <JsonLd data={blogListSchema} />

            <PageHero
                label="Our Blog"
                title="Stories & Inspiration"
                description="Tips, behind-the-scenes stories, and insights from our years of capturing beautiful love stories."
                backgroundImage="/images/hero-blog.png"
            />

            <section className="section-padding">
                <div className="container-width">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {posts.map((post, i) => (
                            <BlogCard
                                key={post._id}
                                title={post.title}
                                slug={post.slug.current}
                                excerpt={post.excerpt}
                                mainImage={post.mainImage}
                                publishedAt={post.publishedAt}
                                author={post.author}
                                index={i}
                            />
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
