import { defineField, defineType } from "sanity";

export default defineType({
    name: "siteSettings",
    title: "Site Settings",
    type: "document",
    fields: [
        defineField({
            name: "title",
            title: "Site Title",
            type: "string",
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: "tagline",
            title: "Tagline",
            type: "string",
        }),
        defineField({
            name: "logo",
            title: "Logo",
            type: "image",
            options: { hotspot: true },
        }),
        defineField({
            name: "heroImages",
            title: "Hero Images",
            type: "array",
            of: [{ type: "image", options: { hotspot: true } }],
        }),
        defineField({
            name: "contactInfo",
            title: "Contact Information",
            type: "object",
            fields: [
                { name: "email", title: "Email", type: "string" },
                { name: "phone", title: "Phone", type: "string" },
                { name: "address", title: "Address", type: "text", rows: 3 },
            ],
        }),
        defineField({
            name: "socialLinks",
            title: "Social Media Links",
            type: "object",
            fields: [
                { name: "instagram", title: "Instagram", type: "url" },
                { name: "facebook", title: "Facebook", type: "url" },
                { name: "pinterest", title: "Pinterest", type: "url" },
                { name: "youtube", title: "YouTube", type: "url" },
            ],
        }),
    ],
    preview: {
        select: { title: "title" },
    },
});
