import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			// Transform string to Date object
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
			visibility: z.enum(['public', 'draft']).default('public'),
			maturity: z.enum(['semilla', 'en-cultivo', 'perenne']).default('semilla'),
			tags: z.array(z.string()).default([]),
			technicalNote: z
				.object({
					candidate: z.boolean().default(false),
					id: z
						.string()
						.regex(/^[A-Z0-9]+-TN-\d{4}-\d{3,}$/)
						.optional(),
					status: z
						.enum(['none', 'candidate', 'draft', 'sandbox', 'published'])
						.default('none'),
					version: z.string().optional(),
					doi: z.string().optional(),
					zenodoUrl: z.string().url().optional(),
				})
				.optional(),
		}),
});

const projects = defineCollection({
	loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		homeSummary: z.string().optional(),
		kind: z.enum(['agent', 'system']),
		visibility: z.enum(['public', 'draft']).default('public'),
		stage: z.enum(['activo', 'en-construccion', 'en-cola', 'open-source', 'trayectoria']),
		stageLabel: z.string(),
		stageNote: z.string().optional(),
		codeAvailability: z.string().optional(),
		capability: z.string().optional(),
		researchQuestion: z.string().optional(),
		slugAnchor: z.string().optional(),
		order: z.number(),
		roman: z.string().optional(),
		domain: z.string().optional(),
		subtitle: z.string().optional(),
		updatedDate: z.coerce.date(),
		evidenceUrl: z.string().url().optional(),
		evidenceLabel: z.string().optional(),
		featured: z.boolean().default(false),
	}),
});

const artifacts = defineCollection({
	loader: glob({ base: './src/content/artifacts', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		subtitle: z.string().optional(),
		anchor: z.string(),
		description: z.string(),
		kind: z.enum(['method', 'book', 'slides', 'manifesto']),
		visibility: z.enum(['public', 'draft']).default('public'),
		stage: z.enum(['activo', 'abierto', 'experimental', 'en-preparacion']),
		stageLabel: z.string(),
		order: z.number(),
		updatedDate: z.coerce.date(),
		evidenceUrl: z.string().url().optional(),
		evidenceLabel: z.string().optional(),
		secondaryUrl: z.string().url().optional(),
		secondaryLabel: z.string().optional(),
		featured: z.boolean().default(false),
		ctaLabel: z.string().optional(),
		copyableMarkdown: z.string().optional(),
	}),
});

export const collections = { blog, projects, artifacts };
