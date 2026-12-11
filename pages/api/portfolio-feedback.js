import fs from 'fs';
import path from 'path';

const FILE = path.join(process.cwd(), 'data', 'portfolio-feedback.json');
const HOUR_MS = 60 * 60 * 1000;
const IP_CAP = 10;
const MAX_NOTES = 200;
const ipHits = new Map();

function clientIp(req) {
  const forwarded = req.headers['x-forwarded-for'];
  const raw = Array.isArray(forwarded) ? forwarded[0] : forwarded || req.socket?.remoteAddress || 'local';
  return String(raw).split(',')[0].trim() || 'local';
}

function allow(ip) {
  const now = Date.now();
  const row = ipHits.get(ip) || { n: 0, at: now };
  if (now - row.at > HOUR_MS) {
    row.n = 0;
    row.at = now;
  }
  if (row.n >= IP_CAP) return false;
  row.n += 1;
  ipHits.set(ip, row);
  return true;
}

function readNotes() {
  try {
    const parsed = JSON.parse(fs.readFileSync(FILE, 'utf8'));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).end();
  }
  const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
  if (message.length < 4 || message.length > 2000) {
    return res.status(400).json({ error: 'message' });
  }
  if (!allow(clientIp(req))) return res.status(429).json({ error: 'rate' });

  const notes = readNotes();
  notes.push({ at: new Date().toISOString(), message });
  const kept = notes.slice(-MAX_NOTES);
  try {
    fs.mkdirSync(path.dirname(FILE), { recursive: true });
    fs.writeFileSync(FILE, JSON.stringify(kept, null, 2));
  } catch {
    return res.status(500).json({ error: 'save' });
  }
  return res.status(200).json({ ok: true });
}
