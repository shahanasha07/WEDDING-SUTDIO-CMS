import type { Metadata } from "next";
import Image from "next/image";
import { values, team, stats } from "@/lib/data";
import { JsonLd, organizationSchema } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import StatsSection from "@/components/StatsSection";

export const metadata: Metadata = {
    title: "About Us | EternalFrames Wedding Photography",
    description:
        "Learn about EternalFrames — our story, passion, and commitment to capturing timeless wedding moments. Meet our award-winning team of photographers.",
    openGraph: {
        title: "About EternalFrames Wedding Photography",
        description:
            "We're more than photographers — we're storytellers who believe every love story deserves to be told beautifully.",
        images: ["/images/hero-about.png"],
    },
};

const storyParagraphs = [
    {
        text: "EternalFrames was born from a simple belief: that the most meaningful moments in life deserve to be preserved with artistry and care. Founded in 2015 by Alexander Reed, our studio has grown from a one-person passion project into a team of dedicated visual storytellers.",
        highlight: true,
    },
    {
        text: "Over the years, we've had the privilege of capturing more than 500 weddings across diverse cultures, traditions, and destinations. Each wedding taught us something new, deepened our craft, and reinforced our commitment to excellence.",
        highlight: false,
    },
    {
        text: 'Today, EternalFrames is recognized for its unique blend of photojournalistic storytelling and fine-art portraiture — a style we call "Timeless Documentary." Our photos don\'t just show what happened; they make you feel it all over again.',
        highlight: false,
    },
];

export default function AboutPage() {
    return (
        <>
            <JsonLd data={organizationSchema()} />

            <PageHero
                label="Our Story"
                title="Behind the Lens"
                description="We're more than photographers — we're storytellers, memory keepers, and hopeless romantics who believe every love story deserves to be told beautifully."
                backgroundImage="/images/hero-about.png"
            />

            {/* Story with Image */}
            <section className="section-padding">
                <div className="container-width">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        {/* Image Side */}
                        <div className="relative">
                            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                                <Image
                                    src="/images/hero-about.png"
                                    alt="EternalFrames studio behind the scenes"
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="object-cover opacity-50"
                                />
                            </div>
                            {/* Decorative accent frame */}
                            <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-accent-gold/20 rounded-2xl -z-10" />
                            {/* Stats overlay */}
                            <div className="absolute bottom-8 left-8 glass-card px-6 py-4">
                                <p className="text-3xl font-serif gold-gradient font-bold">
                                    {stats[0].number}
                                </p>
                                <p className="text-text-muted text-sm">{stats[0].label}</p>
                            </div>
                        </div>

                        {/* Text Side */}
                        <div>
                            <span className="inline-block text-accent-gold uppercase tracking-[0.3em] text-sm font-medium mb-3">
                                Est. 2015
                            </span>
                            <h2 className="mb-8">
                                A Decade of Capturing Love
                            </h2>
                            <div className="space-y-6">
                                {storyParagraphs.map((para, i) => (
                                    <p
                                        key={i}
                                        className={`text-lg leading-relaxed ${para.highlight ? "text-text" : "text-text-muted"
                                            }`}
                                    >
                                        {para.text}
                                    </p>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Bar */}
            <StatsSection/>

            {/* Values */}
            <section className="section-padding bg-bg-light">
                <div className="container-width">
                    <SectionHeading label="Our Values" title="What We Stand For" />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {values.map((v, i) => (
                            <div key={i} className="glass-card p-8 text-center hover-lift">
                                <div className="w-14 h-14 rounded-2xl bg-accent-gold/10 flex items-center justify-center mx-auto mb-5">
                                    <v.icon size={24} className="text-accent-gold" />
                                </div>
                                <h3 className="text-lg font-serif mb-3">{v.title}</h3>
                                <p className="text-text-muted text-sm leading-relaxed">
                                    {v.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="section-padding">
                <div className="container-width">
                    <SectionHeading
                        label="The Team"
                        title="Meet the Artists"
                        description="The creative minds behind EternalFrames."
                    />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {team.map((member, i) => (
                            <div key={i} className="glass-card overflow-hidden hover-lift">
                                <div className="h-52 bg-gradient-to-br from-primary-light to-primary flex items-center justify-center relative overflow-hidden">
                                    <Image
                                        src="/images/hero-about.png"
                                        alt={member.name}
                                        fill
                                        sizes="(max-width: 768px) 100vw, 33vw"
                                        className="object-cover opacity-30"
                                    />
                                    <span className="relative z-10 text-7xl font-serif text-accent-gold/50">
                                        {member.name.charAt(0)}
                                    </span>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-serif mb-1">{member.name}</h3>
                                    <p className="text-accent-gold text-sm mb-3">{member.role}</p>
                                    <p className="text-text-muted text-sm leading-relaxed">
                                        {member.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
