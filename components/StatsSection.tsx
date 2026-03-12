import Image from "next/image";
import { stats } from "@/lib/data";

export default function StatsSection() {
    return (
        <section className="py-20 bg-primary-dark relative overflow-hidden">
            <Image
                src="/images/hero-gallery.png"
                alt="Wedding moments collage"
                fill
                quality={60}
                sizes="100vw"
                className="object-cover opacity-25"
            />
            <div className="relative z-10 container-width">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {stats.map((stat, i) => (
                        <div key={i} className="text-center">
                            <p className={`text-4xl md:text-5xl mb-2 font-serif gold-gradient font-bold`}>
                                {stat.number}
                            </p>
                            <p className={`text-text-muted text-sm uppercase tracking-wider`}>
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
