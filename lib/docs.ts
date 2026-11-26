import fs from 'fs';
import path from 'path';
import GithubSlugger from 'github-slugger';

export interface TocItem {
  id: string;
  text: string;
  level: number;
}

export interface DocMeta {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  categoryOrder: number;
  order: number;
  track: string;
  readingTime: string;
  summary: string;
  tags: string[];
}

export interface DocDetail extends DocMeta {
  content: string;
  toc: TocItem[];
}

export interface DocCategoryGroup {
  category: string;
  categoryOrder: number;
  items: DocMeta[];
}

const CONTENT_DIR = path.join(process.cwd(), 'content', 'knowledge');

function parseFrontmatter(raw: string): { data: Record<string, string | string[]>; content: string } {
  const normalized = raw.replace(/\r\n/g, '\n');
  if (!normalized.startsWith('---\n')) {
    return { data: {}, content: normalized };
  }
  const endIdx = normalized.indexOf('\n---\n', 4);
  if (endIdx === -1) {
    return { data: {}, content: normalized };
  }
  const fmBlock = normalized.slice(4, endIdx);
  const content = normalized.slice(endIdx + 5).trimStart();
  const data: Record<string, string | string[]> = {};

  let currentArrayKey: string | null = null;
  for (const line of fmBlock.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    if (trimmed.startsWith('- ') && currentArrayKey) {
      const arr = data[currentArrayKey];
      if (Array.isArray(arr)) {
        arr.push(trimmed.slice(2).trim().replace(/^["']|["']$/g, ''));
      }
      continue;
    }

    const colonIdx = line.indexOf(':');
    if (colonIdx !== -1) {
      const key = line.slice(0, colonIdx).trim();
      const val = line.slice(colonIdx + 1).trim();
      if (!val) {
        data[key] = [];
        currentArrayKey = key;
      } else {
        data[key] = val.replace(/^["']|["']$/g, '');
        currentArrayKey = null;
      }
    }
  }

  return { data, content };
}

function extractToc(markdown: string): TocItem[] {
  const slugger = new GithubSlugger();
  const lines = markdown.split(/\r?\n/);
  const toc: TocItem[] = [];
  let inCodeBlock = false;

  for (const line of lines) {
    if (line.trim().startsWith('```')) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;

    const match = /^(#{2,3})\s+(.+)$/.exec(line.trim());
    if (match) {
      const level = match[1].length;
      const rawText = match[2]
        .replace(/`([^`]+)`/g, '$1')
        .replace(/\*\*([^*]+)\*\*/g, '$1')
        .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
        .trim();
      const id = slugger.slug(rawText);
      toc.push({ id, text: rawText, level });
    }
  }
  return toc;
}

export function getAllDocs(): DocMeta[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  const files = fs.readdirSync(CONTENT_DIR).filter((f) => f.endsWith('.md'));

  const docs: DocMeta[] = files.map((file) => {
    const slug = file.replace(/\.md$/, '');
    const raw = fs.readFileSync(path.join(CONTENT_DIR, file), 'utf-8');
    const { data } = parseFrontmatter(raw);
    return {
      slug,
      title: String(data.title || slug),
      shortTitle: String(data.shortTitle || data.title || slug),
      category: String(data.category || '未分类'),
      categoryOrder: Number(data.categoryOrder ?? 99),
      order: Number(data.order ?? 99),
      track: String(data.track || '通用'),
      readingTime: String(data.readingTime || '15 分钟'),
      summary: String(data.summary || ''),
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    };
  });

  return docs.sort((a, b) => {
    if (a.categoryOrder !== b.categoryOrder) return a.categoryOrder - b.categoryOrder;
    return a.order - b.order;
  });
}

export function getDocGroups(): DocCategoryGroup[] {
  const docs = getAllDocs();
  const map = new Map<string, DocCategoryGroup>();
  for (const doc of docs) {
    if (!map.has(doc.category)) {
      map.set(doc.category, {
        category: doc.category,
        categoryOrder: doc.categoryOrder,
        items: [],
      });
    }
    map.get(doc.category)!.items.push(doc);
  }
  return Array.from(map.values()).sort((a, b) => a.categoryOrder - b.categoryOrder);
}

export function getDocBySlug(slug: string): DocDetail | null {
  const filePath = path.join(CONTENT_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, 'utf-8');
  const { data, content } = parseFrontmatter(raw);
  return {
    slug,
    title: String(data.title || slug),
    shortTitle: String(data.shortTitle || data.title || slug),
    category: String(data.category || '未分类'),
    categoryOrder: Number(data.categoryOrder ?? 99),
    order: Number(data.order ?? 99),
    track: String(data.track || '通用'),
    readingTime: String(data.readingTime || '15 分钟'),
    summary: String(data.summary || ''),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    content,
    toc: extractToc(content),
  };
}

export function getAdjacentDocs(slug: string): { prev: DocMeta | null; next: DocMeta | null } {
  const docs = getAllDocs();
  const idx = docs.findIndex((d) => d.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? docs[idx - 1] : null,
    next: idx < docs.length - 1 ? docs[idx + 1] : null,
  };
}
