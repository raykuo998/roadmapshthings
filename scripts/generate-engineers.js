const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const ROLE_DIR = path.join(ROOT, 'roadmaps', 'role');
const SKILL_DIR = path.join(ROOT, 'roadmaps', 'skill');

function loadRoadmaps(dir) {
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.json'));
  const out = {};
  for (const file of files) {
    const arr = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
    for (const r of arr) {
      const name = r.roadmap;
      const levels = { basic: [], intermediate: [], advanced: [] };
      for (const lv of r.levels || []) {
        const level = lv.level;
        for (const cp of lv.checkpoints || []) {
          for (const sub of cp.subCheckpoints || []) {
            levels[level].push(sub.id);
          }
        }
      }
      out[name] = levels;
    }
  }
  return out;
}

const roleRoadmaps = loadRoadmaps(ROLE_DIR);
const skillRoadmaps = loadRoadmaps(SKILL_DIR);
const allRoadmaps = { ...roleRoadmaps, ...skillRoadmaps };

function pickIds(ids, pct) {
  if (pct >= 100) return ids;
  const n = Math.max(0, Math.ceil((ids.length * pct) / 100));
  return ids.slice(0, n);
}

function randomDate(start, end) {
  const s = new Date(start).getTime();
  const e = new Date(end).getTime();
  return new Date(s + Math.random() * (e - s));
}

function formatISO(d) {
  const d2 = new Date(d);
  const y = d2.getUTCFullYear();
  const m = String(d2.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d2.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}T08:00:00Z`;
}

function detectionCountForTier(tier) {
  if (tier === 'core') return 20 + Math.floor(Math.random() * 19);
  if (tier === 'moderate') return 8 + Math.floor(Math.random() * 11);
  return 1 + Math.floor(Math.random() * 5);
}

function buildCompletions(ids, options = {}) {
  const { startDate = '2026-01-06', endDate = '2026-02-13', tier = 'moderate' } = options;
  const completions = {};
  const start = new Date(startDate).getTime();
  const end = new Date(endDate).getTime();
  for (let i = 0; i < ids.length; i++) {
    const id = ids[i];
    const first = new Date(start + Math.random() * (end - start) * 0.6);
    const last = new Date(first.getTime() + Math.random() * (end - first.getTime()));
    const t = tier === 'mixed' || typeof tier !== 'string'
      ? (i < ids.length * 0.4 ? 'core' : i < ids.length * 0.75 ? 'moderate' : 'rare')
      : tier;
    completions[id] = {
      firstDetectedAt: formatISO(first),
      lastDetectedAt: formatISO(last),
      detectionCount: detectionCountForTier(t),
    };
  }
  return completions;
}

function mergeCompletions(...maps) {
  const out = {};
  for (const m of maps) {
    for (const [k, v] of Object.entries(m)) out[k] = v;
  }
  return out;
}

function roadmapProgress(completions, roadmapVersion = '1.0') {
  const dates = Object.values(completions).flatMap(c => [c.firstDetectedAt, c.lastDetectedAt]);
  const firstUnlockedAt = dates.reduce((a, b) => (a < b ? a : b));
  const lastActivityAt = dates.reduce((a, b) => (a > b ? a : b));
  return {
    roadmapVersion,
    firstUnlockedAt,
    lastActivityAt,
    completions,
  };
}

const engineers = [
  {
    userId: 'eng-012',
    name: 'Linda Garcia',
    createdAt: '2026-01-05T00:00:00Z',
    lastScannedAt: '2026-02-13T08:00:00Z',
    roadmaps: [
      { key: 'role:DevOps Beginner', basic: 100, intermediate: 90, advanced: 70 },
      { key: 'role:DevOps', basic: 90, intermediate: 80, advanced: 50 },
      { key: 'role:DevSecOps', basic: 50, intermediate: 30, advanced: 10 },
      { key: 'skill:Docker', basic: 90, intermediate: 80, advanced: 50 },
      { key: 'skill:Kubernetes', basic: 70, intermediate: 50, advanced: 20 },
      { key: 'skill:AWS', basic: 80, intermediate: 60, advanced: 30 },
      { key: 'skill:Terraform', basic: 60, intermediate: 40, advanced: 15 },
      { key: 'skill:Linux', basic: 90, intermediate: 70, advanced: 30 },
      { key: 'skill:Shell / Bash', basic: 80, intermediate: 60, advanced: 20 },
      { key: 'skill:Git and GitHub', basic: 80, intermediate: 60, advanced: 30 },
      { key: 'skill:Python', basic: 50, intermediate: 25, advanced: 0 },
      { key: 'skill:Go', basic: 30, intermediate: 10, advanced: 0 },
    ],
  },
  {
    userId: 'eng-013',
    name: "Mike O'Brien",
    createdAt: '2026-01-05T00:00:00Z',
    lastScannedAt: '2026-02-13T08:00:00Z',
    roadmaps: [
      { key: 'role:DevOps Beginner', basic: 90, intermediate: 70, advanced: 40 },
      { key: 'role:DevOps', basic: 70, intermediate: 50, advanced: 20 },
      { key: 'skill:Docker', basic: 70, intermediate: 50, advanced: 15 },
      { key: 'skill:AWS', basic: 60, intermediate: 35, advanced: 10 },
      { key: 'skill:Linux', basic: 70, intermediate: 40, advanced: 0 },
      { key: 'skill:Shell / Bash', basic: 60, intermediate: 30, advanced: 0 },
      { key: 'skill:Git and GitHub', basic: 70, intermediate: 40, advanced: 10 },
      { key: 'skill:Python', basic: 40, intermediate: 15, advanced: 0 },
      { key: 'skill:Terraform', basic: 30, intermediate: 10, advanced: 0 },
    ],
  },
  {
    userId: 'eng-014',
    name: 'Nancy Huang',
    createdAt: '2026-01-05T00:00:00Z',
    lastScannedAt: '2026-02-13T08:00:00Z',
    roadmaps: [
      { key: 'role:Data Engineer', basic: 80, intermediate: 60, advanced: 25 },
      { key: 'role:Data Analyst', basic: 60, intermediate: 30, advanced: 0 },
      { key: 'skill:Python', basic: 80, intermediate: 60, advanced: 20 },
      { key: 'skill:SQL', basic: 90, intermediate: 70, advanced: 30 },
      { key: 'skill:PostgreSQL', basic: 80, intermediate: 60, advanced: 20 },
      { key: 'skill:MongoDB', basic: 50, intermediate: 20, advanced: 0 },
      { key: 'skill:Elasticsearch', basic: 40, intermediate: 15, advanced: 0 },
      { key: 'skill:Docker', basic: 50, intermediate: 25, advanced: 0 },
      { key: 'skill:AWS', basic: 40, intermediate: 15, advanced: 0 },
      { key: 'skill:Git and GitHub', basic: 60, intermediate: 30, advanced: 0 },
    ],
  },
  {
    userId: 'eng-015',
    name: 'Oscar Rivera',
    createdAt: '2026-01-05T00:00:00Z',
    lastScannedAt: '2026-02-13T08:00:00Z',
    roadmaps: [
      { key: 'role:Data Analyst', basic: 80, intermediate: 55, advanced: 20 },
      { key: 'role:BI Analyst', basic: 60, intermediate: 30, advanced: 0 },
      { key: 'skill:Python', basic: 70, intermediate: 40, advanced: 10 },
      { key: 'skill:SQL', basic: 80, intermediate: 55, advanced: 15 },
      { key: 'skill:PostgreSQL', basic: 60, intermediate: 30, advanced: 0 },
      { key: 'skill:Elasticsearch', basic: 30, intermediate: 0, advanced: 0 },
      { key: 'skill:Git and GitHub', basic: 50, intermediate: 20, advanced: 0 },
    ],
  },
  {
    userId: 'eng-016',
    name: 'Priya Sharma',
    createdAt: '2026-01-05T00:00:00Z',
    lastScannedAt: '2026-02-13T08:00:00Z',
    roadmaps: [
      { key: 'role:AI Engineer', basic: 80, intermediate: 60, advanced: 30 },
      { key: 'role:AI Agents', basic: 60, intermediate: 40, advanced: 15 },
      { key: 'skill:Python', basic: 90, intermediate: 70, advanced: 30 },
      { key: 'skill:JavaScript', basic: 50, intermediate: 20, advanced: 0 },
      { key: 'skill:TypeScript', basic: 40, intermediate: 15, advanced: 0 },
      { key: 'skill:SQL', basic: 60, intermediate: 30, advanced: 0 },
      { key: 'skill:PostgreSQL', basic: 50, intermediate: 20, advanced: 0 },
      { key: 'skill:Docker', basic: 40, intermediate: 15, advanced: 0 },
      { key: 'skill:AWS', basic: 30, intermediate: 10, advanced: 0 },
      { key: 'skill:Prompt Engineering', basic: 80, intermediate: 60, advanced: 25 },
      { key: 'skill:Git and GitHub', basic: 60, intermediate: 30, advanced: 0 },
    ],
  },
  {
    userId: 'eng-017',
    name: 'Quinn Foster',
    createdAt: '2026-01-05T00:00:00Z',
    lastScannedAt: '2026-02-13T08:00:00Z',
    roadmaps: [
      { key: 'role:QA', basic: 80, intermediate: 60, advanced: 25 },
      { key: 'skill:JavaScript', basic: 60, intermediate: 30, advanced: 10 },
      { key: 'skill:TypeScript', basic: 50, intermediate: 20, advanced: 0 },
      { key: 'skill:Python', basic: 60, intermediate: 30, advanced: 0 },
      { key: 'skill:SQL', basic: 50, intermediate: 20, advanced: 0 },
      { key: 'skill:Docker', basic: 30, intermediate: 10, advanced: 0 },
      { key: 'skill:Linux', basic: 40, intermediate: 15, advanced: 0 },
      { key: 'skill:Shell / Bash', basic: 30, intermediate: 10, advanced: 0 },
      { key: 'skill:Git and GitHub', basic: 60, intermediate: 30, advanced: 10 },
    ],
  },
  {
    userId: 'eng-018',
    name: 'Rachel Yamamoto',
    createdAt: '2026-01-05T00:00:00Z',
    lastScannedAt: '2026-02-13T08:00:00Z',
    roadmaps: [
      { key: 'role:UX Design', basic: 80, intermediate: 55, advanced: 20 },
      { key: 'role:Frontend Beginner', basic: 70, intermediate: 40, advanced: 10 },
      { key: 'skill:HTML', basic: 70, intermediate: 35, advanced: 0 },
      { key: 'skill:CSS', basic: 80, intermediate: 50, advanced: 10 },
      { key: 'skill:Design System', basic: 70, intermediate: 40, advanced: 15 },
      { key: 'skill:Git and GitHub', basic: 40, intermediate: 10, advanced: 0 },
    ],
  },
  {
    userId: 'eng-019',
    name: 'Sam Chen',
    createdAt: '2026-01-05T00:00:00Z',
    lastScannedAt: '2026-02-13T08:00:00Z',
    roadmaps: [
      { key: 'role:Engineering Manager', basic: 80, intermediate: 60, advanced: 30 },
      { key: 'role:Backend', basic: 60, intermediate: 40, advanced: 20 },
      { key: 'role:Software Architect', basic: 50, intermediate: 30, advanced: 10 },
      { key: 'skill:JavaScript', basic: 50, intermediate: 25, advanced: 0 },
      { key: 'skill:TypeScript', basic: 40, intermediate: 15, advanced: 0 },
      { key: 'skill:Python', basic: 50, intermediate: 25, advanced: 0 },
      { key: 'skill:System Design', basic: 70, intermediate: 50, advanced: 25 },
      { key: 'skill:Design Architecture', basic: 60, intermediate: 40, advanced: 15 },
      { key: 'skill:Git and GitHub', basic: 70, intermediate: 40, advanced: 15 },
    ],
  },
  {
    userId: 'eng-020',
    name: 'Tina Williams',
    createdAt: '2026-01-05T00:00:00Z',
    lastScannedAt: '2026-02-13T08:00:00Z',
    roadmaps: [
      { key: 'role:Product Manager', basic: 70, intermediate: 45, advanced: 15 },
      { key: 'skill:System Design', basic: 40, intermediate: 15, advanced: 0 },
      { key: 'skill:Git and GitHub', basic: 30, intermediate: 10, advanced: 0 },
      { key: 'skill:Computer Science', basic: 30, intermediate: 10, advanced: 0 },
    ],
  },
];

const toGenerate = process.argv[2] === '--only-017-020'
  ? engineers.filter(e => ['eng-017', 'eng-018', 'eng-019', 'eng-020'].includes(e.userId))
  : engineers;

for (const eng of toGenerate) {
  const roadmapsOut = {};
  for (const r of eng.roadmaps) {
    const [, roadmapName] = r.key.split(':');
    const levels = allRoadmaps[roadmapName];
    if (!levels) {
      console.error('Unknown roadmap:', roadmapName);
      continue;
    }
    const ids = [
      ...pickIds(levels.basic, r.basic),
      ...pickIds(levels.intermediate, r.intermediate),
      ...pickIds(levels.advanced, r.advanced),
    ];
    if (ids.length === 0) continue;
    const tier = r.key.startsWith('role:') && (r.key.includes('DevOps') || r.key.includes('Data Engineer') || r.key.includes('AI Engineer')) ? 'core' : 'moderate';
    const completions = buildCompletions(ids, { tier: ids.length > 15 ? 'core' : tier === 'core' ? 'core' : 'mixed' });
    roadmapsOut[r.key] = roadmapProgress(completions);
  }
  const payload = {
    userId: eng.userId,
    name: eng.name,
    createdAt: eng.createdAt,
    lastScannedAt: eng.lastScannedAt,
    roadmaps: roadmapsOut,
  };
  const outPath = path.join(ROOT, 'engineers', `${eng.userId}.json`);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(payload, null, 2), 'utf8');
  console.log('Wrote', outPath);
}

console.log('Done.');
