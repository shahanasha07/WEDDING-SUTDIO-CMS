import Link from "next/link";
import Image from "next/image";
import { client } from "@/lib/sanity";
import { servicesQuery, testimonialsQuery } from "@/lib/queries";
import {
  fallbackServices,
  fallbackTestimonials,
  stats,
  whyChooseUs,
} from "@/lib/data";
import { JsonLd, organizationSchema, serviceSchema } from "@/lib/seo";
import HeroSection from "@/components/HeroSection";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import TestimonialCard from "@/components/TestimonialCard";
import StatsSection from "@/components/StatsSection";
import { HiStar, HiArrowRight } from "react-icons/hi";

export default async function Home() {
  let services = fallbackServices;
  let testimonials = fallbackTestimonials;

  try {
    const cmsServices = await client.fetch(servicesQuery);
    if (cmsServices?.length > 0) services = cmsServices;
    const cmsTestimonials = await client.fetch(testimonialsQuery);
    if (cmsTestimonials?.length > 0) testimonials = cmsTestimonials;
  } catch {
    // fallback
  }

  return (
    <>
      <JsonLd data={organizationSchema()} />
      <JsonLd data={serviceSchema(services.slice(0, 4))} />

      {/* Hero */}
      <HeroSection
        title="Capturing Your Forever Moments"
        subtitle="We specialize in telling your unique love story through breathtaking, timeless photography that you'll treasure for generations."
        ctaText="Explore Gallery"
        ctaLink="/gallery"
        secondaryText="Book Your Session"
        secondaryLink="/contact"
        backgroundImage="/images/hero-home.png"
      />

      {/* Why Choose Us */}
      <section className="section-padding bg-bg-light">
        <div className="container-width">
          <SectionHeading
            label="Why Choose Us"
            title="Crafting Visual Love Stories"
            description="With a passion for storytelling and an eye for detail, we transform fleeting moments into eternal memories."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whyChooseUs.map((item, i) => (
              <div key={i} className="glass-card p-8 text-center hover-lift">
                <div className="w-16 h-16 rounded-2xl bg-accent-gold/10 flex items-center justify-center mx-auto mb-6">
                  <item.icon size={28} className="text-accent-gold" />
                </div>
                <h3 className="text-lg font-serif mb-3">{item.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding">
        <div className="container-width">
          <SectionHeading
            label="Our Services"
            title="Tailored Photography Packages"
            description="From intimate elopements to grand celebrations, we offer comprehensive packages designed for every love story."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.slice(0, 4).map((service, i) => (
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
          <div className="text-center mt-12">
            <Link href="/services" className="btn-outline">
              View All Services <HiArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <StatsSection />

      {/* Testimonials */}
      <section className="section-padding bg-bg-light">
        <div className="container-width">
          <SectionHeading
            label="Love Notes"
            title="What Our Couples Say"
            description="The greatest reward is knowing our couples cherish their photos as much as we loved capturing them."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <TestimonialCard
                key={t._id}
                name={t.name}
                role={t.role}
                quote={t.quote}
                image={t.image}
                rating={t.rating}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding relative overflow-hidden">
        <Image
          src="/images/hero-contact.png"
          alt="Book a session"
          fill
          // quality={60}
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark/80 via-primary/80 to-primary-light/90 opacity-80" />
        <div className="relative z-10 container-width text-center">
          <div className="flex justify-center mb-6">
            <HiStar size={32} className="text-accent-gold" />
          </div>
          <h2 className="mb-4">Ready to Tell Your Story?</h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto mb-10">
            Let&apos;s create something beautiful together. Book a free
            consultation and let us bring your vision to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-primary">
              Book Free Consultation
            </Link>
            <Link href="/gallery" className="btn-outline">
              View Our Portfolio
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
