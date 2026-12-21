import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '../lib/config';
import { noteURL, isListed, byDateDesc } from '../lib/content';
import type { APIContext } from 'astro';

// The feed keeps every listed note, including earlier non-engineering writing, so existing subscribers lose nothing.
// Item links (and therefore GUIDs) stay on the original apex host the feed was first published with;
// switching them to www would make feed readers re-deliver every item. The apex redirects to www.
const FEED_ORIGIN = 'https://bessilabs.com';

export async function GET(_context: APIContext) {
  const notes = (await getCollection('notes')).filter(isListed).sort(byDateDesc);

  return rss({
    title: SITE.title,
    description: SITE.description,
    site: FEED_ORIGIN,
    items: notes.map((note) => ({
      title: note.data.title,
      description: note.data.summary,
      pubDate: note.data.date,
      link: noteURL(note),
      categories: note.data.tags,
    })),
    customData: `<language>en</language>`,
  });
}
