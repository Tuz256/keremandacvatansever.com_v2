import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";
import { TAGS } from "./data/tags.js";

const tagKeys = Object.keys(TAGS) as [keyof typeof TAGS, ...(keyof typeof TAGS)[]];

const recipes = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/recipes" }),
  schema: ({ image }) =>
    z.object({
      category: z.string(),
      title: z.string(),
      description: z.string(),
      tags: z.array(z.enum(tagKeys)),
      color: z.string().optional(),
      image: image(),
      ingredients: z.array(z.string()),
    }),
});

export const collections = {
  recipes,
};