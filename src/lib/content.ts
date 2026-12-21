import type { CollectionEntry } from 'astro:content';

type Note = CollectionEntry<'notes'>;

export function noteSlug(note: Note): string {
  return note.id.split('/').at(-1)!;
}

export function noteURL(note: Note): string {
  return `/notes/${noteSlug(note)}`;
}

/** Published and listable: not a draft, not unlisted. */
export function isListed(note: Note): boolean {
  return !note.data.draft && note.data.visibility === 'public';
}

const ENGINEERING_TYPES = new Set(['technical-note', 'experiment', 'paper-memo', 'adr']);

/** Engineering notes: the Computation room plus any note using a research-note type. */
export function isEngineering(note: Note): boolean {
  return note.data.room === 'the-engine' || ENGINEERING_TYPES.has(note.data.type);
}

const TYPE_LABELS: Record<string, string> = {
  'technical-note': 'Technical note',
  experiment: 'Experiment',
  'paper-memo': 'Paper memo',
  adr: 'ADR',
  essay: 'Essay',
  'lab-note': 'Lab note',
  study: 'Study',
  artifact: 'Project note',
  log: 'Log',
};

export function typeLabel(type: string): string {
  return TYPE_LABELS[type] ?? type;
}

export function byDateDesc(a: Note, b: Note): number {
  return b.data.date.valueOf() - a.data.date.valueOf();
}

export function formatDate(date: Date, month: 'short' | 'long' = 'short'): string {
  return date.toLocaleDateString('en-US', { year: 'numeric', month, day: 'numeric', timeZone: 'UTC' });
}
