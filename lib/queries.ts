import { groq } from "next-sanity";

// Services
export const servicesQuery = groq`*[_type == "service"] | order(order asc) {
  _id,
  title,
  slug,
  description,
  image,
  features,
  price
}`;

// Gallery Images
export const galleryQuery = groq`*[_type == "galleryImage"] | order(order asc) {
  _id,
  title,
  image,
  category
}`;

// Blog Posts (list)
export const postsQuery = groq`*[_type == "post"] | order(publishedAt desc) {
  _id,
  title,
  slug,
  mainImage,
  excerpt,
  publishedAt,
  author
}`;

// Single Blog Post
export const postBySlugQuery = groq`*[_type == "post" && slug.current == $slug][0] {
  _id,
  title,
  slug,
  mainImage,
  body,
  excerpt,
  publishedAt,
  author
}`;

// Testimonials
export const testimonialsQuery = groq`*[_type == "testimonial"] | order(_createdAt desc) {
  _id,
  name,
  role,
  quote,
  image,
  rating
}`;

// Site Settings (singleton)
export const siteSettingsQuery = groq`*[_type == "siteSettings"][0] {
  title,
  tagline,
  logo,
  heroImages,
  socialLinks,
  contactInfo
}`;
