// Usage: npm run new -- "My post title"
import { writeFileSync, existsSync } from 'node:fs';

const title = process.argv.slice(2).join(' ').trim();
if (!title) {
  console.error('Usage: npm run new -- "My post title"');
  process.exit(1);
}

const now = new Date();
const day = now.toISOString().slice(0, 10);
const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const file = `src/content/posts/${day}-${slug}.md`;

if (existsSync(file)) {
  console.error(`${file} already exists`);
  process.exit(1);
}

writeFileSync(
  file,
  `---\ntitle: ${JSON.stringify(title)}\ndate: ${now.toISOString()}\ncategories: []\ndraft: true\n---\n\n`,
);
console.log(`Created ${file} (draft: true — flip it to publish)`);
