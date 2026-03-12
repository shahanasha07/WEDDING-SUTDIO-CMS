import { HiCamera, HiHeart, HiSparkles, HiEye } from "react-icons/hi";
import type { IconType } from "react-icons";

/* ===========================
   SERVICES — shared between Home & Services pages
   =========================== */

export interface ServiceData {
    _id: string;
    title: string;
    description: string;
    features: string[];
    price: string;
    image?: any;
}

export const fallbackServices: ServiceData[] = [
    {
        _id: "1",
        title: "Wedding Day Coverage",
        description:
            "Complete documentation of your wedding day from preparation to the last dance. We capture every emotion, every tear of joy, every smile.",
        features: [
            "Full day coverage (10+ hours)",
            "Two professional photographers",
            "500+ edited photos",
            "Online gallery delivery",
            "Highlight video reel",
            "Complimentary engagement session",
        ],
        price: "$2,500",
    },
    {
        _id: "2",
        title: "Pre-Wedding Shoot",
        description:
            "A beautiful session before the big day to capture the excitement and anticipation. Perfect for save-the-date cards.",
        features: [
            "2-hour session",
            "Multiple locations",
            "50+ edited photos",
            "Outfit change included",
            "Props provided",
            "Print-ready high-res files",
        ],
        price: "$800",
    },
    {
        _id: "3",
        title: "Engagement Session",
        description:
            "Celebrate the moment you said 'yes' with a stunning engagement photoshoot that tells the story of your love.",
        features: [
            "1.5-hour session",
            "Scenic location of choice",
            "40+ edited photos",
            "Print-ready files",
            "Social media optimized images",
        ],
        price: "$600",
    },
    {
        _id: "4",
        title: "Couple Portraits",
        description:
            "Timeless portraits that capture the essence of your relationship. Ideal for anniversaries, milestones, or just because.",
        features: [
            "1-hour session",
            "Studio or outdoor",
            "30+ edited photos",
            "Fine art retouching",
            "Gallery-quality prints available",
        ],
        price: "$450",
    },
    {
        _id: "5",
        title: "Destination Wedding",
        description:
            "Dream wedding in a far-off paradise? We'll be there to capture every moment, from the locale to the celebration.",
        features: [
            "Travel worldwide",
            "Multi-day coverage",
            "Location scouting",
            "800+ edited photos",
            "Custom wedding album",
            "Drone aerial photography",
        ],
        price: "$5,000",
    },
    {
        _id: "6",
        title: "Event Coverage",
        description:
            "Professional photography for rehearsal dinners, sangeet ceremonies, reception parties, and all wedding-related events.",
        features: [
            "4-hour coverage",
            "Candid & posed shots",
            "200+ edited photos",
            "Quick 48-hour preview delivery",
            "Group & family formals",
        ],
        price: "$1,200",
    },
];

/* ===========================
   TESTIMONIALS
   =========================== */

export interface TestimonialData {
    _id: string;
    name: string;
    role: string;
    quote: string;
    rating: number;
    image?: any;
}

export const fallbackTestimonials: TestimonialData[] = [
    {
        _id: "t1",
        name: "Sarah & Michael",
        role: "Garden Wedding",
        quote:
            "EternalFrames captured our wedding day so beautifully that every photo brings us back to that magical moment. Their attention to detail is unmatched.",
        rating: 5,
    },
    {
        _id: "t2",
        name: "Emily & David",
        role: "Beach Wedding",
        quote:
            "We were blown away by the professionalism and artistry. The photos exceeded our wildest expectations. Truly a gifted team of photographers!",
        rating: 5,
    },
    {
        _id: "t3",
        name: "Priya & Arjun",
        role: "Traditional Wedding",
        quote:
            "They understood our cultural traditions perfectly and captured every ritual with such grace. Our families are thrilled with the photos.",
        rating: 5,
    },
];

/* ===========================
   BLOG POSTS
   =========================== */

export interface PostData {
    _id: string;
    title: string;
    slug: { current: string };
    excerpt: string;
    publishedAt: string;
    author: string;
    mainImage?: any;
}

export const fallbackPosts: PostData[] = [
    {
        _id: "p1",
        title: "10 Tips for Stunning Wedding Photos",
        slug: { current: "tips-for-stunning-wedding-photos" },
        excerpt:
            "From golden hour timing to choosing the right outfits, here are our top tips for ensuring your wedding photos are absolutely breathtaking.",
        publishedAt: "2025-12-15",
        author: "Alexander Reed",
    },
    {
        _id: "p2",
        title: "Behind the Scenes: A Garden Wedding",
        slug: { current: "behind-the-scenes-garden-wedding" },
        excerpt:
            "Take a peek behind the lens as we share the story of Sarah and Michael's magical garden wedding and how we captured every moment.",
        publishedAt: "2025-11-28",
        author: "Sophia Chen",
    },
    {
        _id: "p3",
        title: "Choosing Your Wedding Photography Style",
        slug: { current: "choosing-wedding-photography-style" },
        excerpt:
            "Documentary, fine art, traditional, or editorial? Understanding different photography styles will help you find the perfect photographer.",
        publishedAt: "2025-11-10",
        author: "Marcus Johnson",
    },
];

/* ===========================
   STATS
   =========================== */

export const stats = [
    { number: "500+", label: "Weddings Captured" },
    { number: "50K+", label: "Photos Delivered" },
    { number: "100%", label: "Happy Couples" },
    { number: "10+", label: "Years Experience" },
];

/* ===========================
   ABOUT — values & team
   =========================== */

export interface ValueItem {
    icon: IconType;
    title: string;
    desc: string;
}

export const values: ValueItem[] = [
    {
        icon: HiHeart,
        title: "Passion-Driven",
        desc: "Every shutter click is fueled by our genuine love for storytelling and capturing authentic emotions.",
    },
    {
        icon: HiEye,
        title: "Attention to Detail",
        desc: "From the glint of a ring to the tear in a parent's eye, we notice and capture the moments that matter most.",
    },
    {
        icon: HiCamera,
        title: "Professional Excellence",
        desc: "Top-tier equipment, continuous learning, and years of experience ensure consistently stunning results.",
    },
    {
        icon: HiSparkles,
        title: "Creative Vision",
        desc: "We blend photojournalistic candids with artistic portraits to create a complete, beautiful narrative.",
    },
];

export interface TeamMember {
    name: string;
    role: string;
    desc: string;
}

export const team: TeamMember[] = [
    {
        name: "Alexander Reed",
        role: "Lead Photographer & Founder",
        desc: "With 15 years of experience and a fine arts background, Alexander brings an editorial eye to every wedding he captures.",
    },
    {
        name: "Sophia Chen",
        role: "Senior Photographer",
        desc: "Sophia's documentary-style approach captures raw, unscripted moments that tell the true story of your day.",
    },
    {
        name: "Marcus Johnson",
        role: "Creative Director",
        desc: "Marcus ensures every gallery is a cohesive visual story, overseeing post-production and creative direction.",
    },
];

/* ===========================
   WHY CHOOSE US — Home page features
   =========================== */

export interface FeatureItem {
    icon: IconType;
    title: string;
    desc: string;
}

export const whyChooseUs: FeatureItem[] = [
    {
        icon: HiCamera,
        title: "Award-Winning Photography",
        desc: "Our work has been recognized by leading industry publications for its artistry and emotional depth.",
    },
    {
        icon: HiHeart,
        title: "Personalized Experience",
        desc: "Every couple is unique. We tailor our approach to match your personality, style, and vision perfectly.",
    },
    {
        icon: HiSparkles,
        title: "Premium Quality",
        desc: "From shooting with top-tier equipment to meticulous post-production, every detail is polished to perfection.",
    },
];

/* ===========================
   CONTACT INFO
   =========================== */

export interface ContactInfoItem {
    icon: IconType;
    title: string;
    primary: string;
    secondary: string;
}

// imported where needed with the icons
