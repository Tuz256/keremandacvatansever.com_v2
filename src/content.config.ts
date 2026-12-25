import { defineCollection } from "astro:content";
import { z } from 'astro/zod';
import { glob } from "astro/loaders";

const eggs = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/egg" }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    tags: z.array(z.string()),
    color: z.string().optional(),
    image: image(),
    ingredients: z.array(z.string()),
  }),
});

const toasts = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/toast" }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    tags: z.array(z.string()),
    color: z.string().optional(),
    image: image(),
    ingredients: z.array(z.string()),
  }),
});

const pastas = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/pasta" }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    tags: z.array(z.string()),
    color: z.string().optional(),
    image: image(),
    ingredients: z.array(z.string()),
  }),
});

const cookies = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/cookie" }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    tags: z.array(z.string()),
    color: z.string().optional(),
    image: image(),
    ingredients: z.array(z.string()),
  }),
});

export const collections = {
  eggs,
  toasts,
  pastas,
  cookies,
};