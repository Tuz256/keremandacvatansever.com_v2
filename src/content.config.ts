import { defineCollection } from "astro:content";
import { z } from 'astro/zod';
import { glob } from "astro/loaders";

const recipes = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/recipes" }),
  schema: ({ image }) => z.object({
    category: z.string(),
    title: z.string(),
    description: z.string(),
    tags: z.array(z.string()),
    color: z.string().optional(),
    image: image(),
    ingredients: z.array(z.string()),
  }),
});

export const collections = {
  recipes,
};