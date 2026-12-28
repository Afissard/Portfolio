import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
    loader: glob({
        base: "./src/content/projects",
        pattern: "**/*.md",
    }),

    schema: z.object({
        title: z.string(),
        description: z.string(),

        category: z.enum([
            "Game Development",
            "Performance Programming",
            "Game Jam",
        ]),

        cover: z.string(),
        coverAlt: z.string(),

        tags: z.array(z.string()),

        role: z.string().optional(),
        team: z.string().optional(),
        period: z.string().optional(),

        technologies: z.array(z.string()).default([]),
        platforms: z.array(z.string()).default([]),

        featured: z.boolean().default(false),
        order: z.number().default(99),

        links: z.object({
            github: z.string().url().optional(),
            steam: z.string().url().optional(),
            trailer: z.string().url().optional(),
            itch: z.string().url().optional(),
        }).optional(),
    }),
});

export const collections = { projects };