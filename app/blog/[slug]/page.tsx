import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { client, urlFor } from "@/lib/sanity";
import { postBySlugQuery } from "@/lib/queries";
import { PortableText } from "@portabletext/react";
import { JsonLd, blogPostSchema } from "@/lib/seo";
import { HiArrowLeft, HiCalendar, HiUser } from "react-icons/hi";

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    try {
        const post = await client.fetch(postBySlugQuery, { slug });
        if (post) {
            return {
                title: `${post.title} | EternalFrames Blog`,
                description: post.excerpt || `Read ${post.title} on our blog.`,
                openGraph: {
                    title: post.title,
                    description: post.excerpt,
                    type: "article",
                    publishedTime: post.publishedAt,
                    authors: [post.author],
                    images: post.mainImage ? [urlFor(post.mainImage).url()] : [],
                },
            };
        }
    } catch {
        // fallback
    }
    return {
        title: "Blog Post | EternalFrames",
    };
}

export default async function BlogPostPage({ params }: Props) {
    const { slug } = await params;
    let post = null;

    try {
        post = await client.fetch(postBySlugQuery, { slug });
    } catch {
        // fallback
    }

    if (!post) {
        notFound();
    }

    const formattedDate = post.publishedAt
        ? new Date(post.publishedAt).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
        })
        : null;

    const mainImageUrl = post.mainImage ? urlFor(post.mainImage).url() : undefined;

    return (
        <>
            <JsonLd
                data={blogPostSchema({
                    title: post.title,
                    slug: post.slug.current,
                    excerpt: post.excerpt,
                    publishedAt: post.publishedAt,
                    author: post.author,
                    mainImageUrl: mainImageUrl,
                })}
            />

            {/* Hero section with background image if available, else fallback gradient */}
            <section className="relative pt-32 pb-20 min-h-[50vh] flex items-end overflow-hidden">
                {mainImageUrl ? (
                    <>
                        <Image
                            src={mainImageUrl}
                            alt={post.title}
                            fill
                            priority
                            quality={85}
                            sizes="100vw"
                            className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/90 to-bg/60" />
                        <div className="absolute inset-0 bg-primary-dark/50" />
                    </>
                ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-dark to-bg" />
                )}

                <div className="relative z-10 container-width max-w-4xl mx-auto w-full px-6">
                    <Link
                        href="/blog"
                        className="inline-flex items-center gap-2 text-accent-gold text-sm mb-8 no-underline hover:gap-3 transition-all"
                    >
                        <HiArrowLeft size={16} /> Back to Blog
                    </Link>

                    <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif mb-6 leading-tight">
                        {post.title}
                    </h1>

                    <div className="flex flex-wrap items-center gap-6 text-sm text-text-muted">
                        {formattedDate && (
                            <span className="flex items-center gap-2">
                                <HiCalendar size={16} className="text-accent-gold" />
                                {formattedDate}
                            </span>
                        )}
                        {post.author && (
                            <span className="flex items-center gap-2">
                                <HiUser size={16} className="text-accent-gold" />
                                {post.author}
                            </span>
                        )}
                    </div>
                </div>
            </section>

            {/* Body */}
            <section className="py-20 px-6">
                <article className="container-width max-w-3xl mx-auto prose prose-invert prose-lg prose-headings:font-serif prose-headings:text-text prose-p:text-text-muted prose-a:text-accent-gold prose-strong:text-text">
                    {post.body ? (
                        <PortableText value={post.body} />
                    ) : (
                        <p className="text-text-muted text-center py-10 italic">
                            This blog post content will appear here once added through the
                            CMS Studio.
                        </p>
                    )}
                </article>
            </section>

            {/* Back CTA */}
            <section className="pb-20 px-6">
                <div className="container-width max-w-3xl mx-auto border-t border-card-border pt-10 text-center">
                    <h3 className="text-2xl font-serif mb-6">Enjoyed this post?</h3>
                    <Link href="/blog" className="btn-outline">
                        <HiArrowLeft size={16} /> Read More Stories
                    </Link>
                </div>
            </section>
        </>
    );
}
