import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const roomSlug = z.enum([
  'the-engine',
  'the-board',
  'the-ear',
  'the-body',
  'the-inner-lab',
  'field-notes',
]);

// Legacy types are kept so historical notes keep their original metadata.
// New engineering notes use: technical-note, experiment, paper-memo, adr.
export const NOTE_TYPES = [
  'technical-note',
  'experiment',
  'paper-memo',
  'adr',
  'essay',
  'lab-note',
  'study',
  'artifact',
  'log',
] as const;

const notes = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    room: roomSlug,
    type: z.enum(NOTE_TYPES),
    tags: z.array(z.string()).default([]),
    summary: z.string(),
    status: z.enum(['seed', 'draft', 'field-note', 'polished', 'evergreen', 'archived']).default('draft'),
    featured: z.boolean().default(false),
    visibility: z.enum(['public', 'unlisted']).default('public'),
    // Research-note metadata (all optional).
    repository: z.string().url().optional(),
    commit: z.string().optional(),
    data: z.string().url().optional(),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    topics: z.array(z.string()).default([]),
    status: z.enum(['published', 'experimental', 'historical']),
    github: z.string().url(),
    report: z.string().optional(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    order: z.number().default(100),
  }),
});

export const collections = { notes, projects };
