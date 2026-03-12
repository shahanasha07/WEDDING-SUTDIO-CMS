import { defineField, defineType } from "sanity";

export default defineType({
    name: "service",
    title: "Services",
    type: "document",
    fields: [
        defineField({
            name: "title",
            title: "Title",
            type: "string",
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: "slug",
            title: "Slug",
            type: "slug",
            options: { source: "title", maxLength: 96 },
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: "description",
            title: "Description",
            type: "text",
            rows: 4,
        }),
        defineField({
            name: "image",
            title: "Image",
            type: "image",
            options: { hotspot: true },
        }),
        defineField({
            name: "features",
            title: "Features",
            type: "array",
            of: [{ type: "string" }],
        }),
        defineField({
            name: "price",
            title: "Starting Price",
            type: "string",
        }),
        defineField({
            name: "order",
            title: "Display Order",
            type: "number",
        }),
    ],
    preview: {
        select: { title: "title", media: "image" },
    },
});
