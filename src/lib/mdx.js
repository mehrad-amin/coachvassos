/**
 * Local MDX Content Loader for /insights.
 *
 * Reads `.mdx` files from `content/insights/` using gray-matter.
 * No database or paid CMS required.
 */

import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const INSIGHTS_DIR = path.join(process.cwd(), 'content', 'insights');

export function getInsightSlugs() {
  if (!fs.existsSync(INSIGHTS_DIR)) {
    return [];
  }

  return fs
    .readdirSync(INSIGHTS_DIR)
    .filter((file) => file.endsWith('.mdx'))
    .map((file) => file.replace(/\.mdx$/, ''));
}

export function getInsightBySlug(slug) {
  const fullPath = path.join(INSIGHTS_DIR, `${slug}.mdx`);
  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const raw = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(raw);

  return {
    slug,
    frontmatter: {
      title: data.title || slug,
      excerpt: data.excerpt || '',
      date: data.date || '',
      readTime: data.readTime || '',
      category: data.category || 'Training',
      coverImage: data.coverImage || null,
      published: data.published !== false,
    },
    content,
  };
}

export function getAllInsights() {
  return getInsightSlugs()
    .map((slug) => getInsightBySlug(slug))
    .filter((item) => item && item.frontmatter.published)
    .sort((a, b) => {
      const dateA = new Date(a.frontmatter.date || 0).getTime();
      const dateB = new Date(b.frontmatter.date || 0).getTime();
      return dateB - dateA;
    });
}
