import { defineField, defineType } from "sanity";

export default defineType({
    name: "testimonial",
    title: "Testimonials",
    type: "document",
    fields: [
        defineField({
            name: "name",
            title: "Client Name",
            type: "string",
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: "role",
            title: "Role / Wedding Type",
            type: "string",
        }),
        defineField({
            name: "quote",
            title: "Quote",
            type: "text",
            rows: 4,
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: "image",
            title: "Photo",
            type: "image",
            options: { hotspot: true },
        }),
        defineField({
            name: "rating",
            title: "Rating (1-5)",
            type: "number",
            validation: (Rule) => Rule.min(1).max(5),
        }),
    ],
    preview: {
        select: { title: "name", subtitle: "role", media: "image" },
    },
});
