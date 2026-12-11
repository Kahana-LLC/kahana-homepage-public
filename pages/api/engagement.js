import fs from 'fs';
import path from 'path';

const FILE = path.join(process.cwd(), 'data', 'engagement-counts.json');

const BASE = {
  'creator-analytics': { likes: 86, views: 4218 },
  'reading-together': { likes: 54, views: 2906 },
  'selling-access': { likes: 47, views: 2341 },
  'recommendation-engine': { likes: 39, views: 1874 },
};

function readCounts() {
  try {
    const raw = fs.readFileSync(FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeCounts(all) {
  fs.mkdirSync(path.dirname(FILE), { recursive: true });
  fs.writeFileSync(FILE, JSON.stringify(all, null, 2));
}

function rowFor(all, slug) {
  const base = BASE[slug] || { likes: 0, views: 0 };
  const current = all[slug];
  if (!current) return { likes: base.likes, views: base.views };
  return {
    likes: Number(current.likes) || 0,
    views: Number(current.views) || 0,
  };
}

function validSlug(slug) {
  return typeof slug === 'string' && /^[a-z0-9-]{1,80}$/.test(slug);
}

export default function handler(req, res) {
  if (req.method === 'GET') {
    const all = readCounts();
    const slug = req.query.slug;
    if (slug) {
      if (!validSlug(slug)) return res.status(400).json({ error: 'slug' });
      return res.status(200).json(rowFor(all, slug));
    }
    return res.status(200).json(all);
  }

  if (req.method === 'POST') {
    const { slug, action } = req.body || {};
    if (!validSlug(slug)) return res.status(400).json({ error: 'slug' });
    const delta = action === 'view' || action === 'like' ? 1 : action === 'unlike' ? -1 : 0;
    const field = action === 'view' ? 'views' : action === 'like' || action === 'unlike' ? 'likes' : '';
    if (!field) return res.status(400).json({ error: 'action' });

    const all = readCounts();
    const row = rowFor(all, slug);
    row[field] = Math.max(0, row[field] + delta);
    all[slug] = row;
    try {
      writeCounts(all);
    } catch {
      return res.status(500).json({ error: 'save' });
    }
    return res.status(200).json(row);
  }

  res.setHeader('Allow', 'GET, POST');
  return res.status(405).end();
}
