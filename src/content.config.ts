import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { validateSlug } from "./typescript/validation.ts";

const pages = defineCollection({
  loader: glob({ base: "./src/content/pages", pattern: "*.mdx" }),
  schema: z.object({
    title: z.string().trim().min(1, "The title must contain at least one non-space character."),
    description: z.string().trim().default(''),
    date: z.iso.date("The date must be an ISO date in the form 'yyyy-mm-dd'."),    
    slug: z.string().superRefine((slug, ctx) => {
        let result: string = validateSlug(slug);
        if (result.length> 0) {
          ctx.addIssue({code: "custom", message: result, fatal: true})
        }
    }),      
    pageType: z.enum(['PageLeft']),
  }),
});

export const collections = { pages };
