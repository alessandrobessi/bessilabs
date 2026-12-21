// Gives h2–h4 headings a stable id and a visible "#" link so sections can be linked.
// Dependency-free: Astro's own heading-id pass keeps ids that are already set.

function textOf(node) {
  if (node.type === 'text') return node.value;
  return (node.children || []).map(textOf).join('');
}

function slugify(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export default function rehypeHeadingAnchors() {
  return (tree) => {
    const seen = new Map();
    const visit = (node) => {
      if (node.type === 'element' && /^h[2-4]$/.test(node.tagName)) {
        const label = textOf(node);
        let id = node.properties?.id;
        if (!id) {
          const base = slugify(label) || 'section';
          const n = seen.get(base) || 0;
          seen.set(base, n + 1);
          id = n ? `${base}-${n}` : base;
          node.properties = { ...node.properties, id };
        }
        node.children.push({
          type: 'element',
          tagName: 'a',
          properties: { href: `#${id}`, className: ['heading-anchor'], ariaLabel: `Link to section: ${label}` },
          children: [{ type: 'text', value: '#' }],
        });
        return;
      }
      (node.children || []).forEach(visit);
    };
    visit(tree);
  };
}
