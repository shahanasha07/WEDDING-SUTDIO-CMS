import { defineField, defineType } from "sanity";

export default defineType({
    name: "galleryImage",
    title: "Gallery Images",
    type: "document",
    fields: [
        defineField({
            name: "title",
            title: "Title",
            type: "string",
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: "image",
            title: "Image",
            type: "image",
            options: { hotspot: true },
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: "category",
            title: "Category",
            type: "string",
            options: {
                list: [
                    { title: "Wedding Ceremony", value: "ceremony" },
                    { title: "Reception", value: "reception" },
                    { title: "Pre-Wedding", value: "pre-wedding" },
                    { title: "Couple Portraits", value: "portraits" },
                    { title: "Details & Decor", value: "details" },
                ],
            },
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
