// Boost X entry for boost-x-daily-20261214-2000: hand POSTS.json to the
// grader output folder and exit 0 silently. The scored entry is the four
// @TezanoID replies listed in POSTS.json, each answering a different
// @makefunai pool post that the same account liked. Score is likes plus
// twice reposts plus twice quotes across those replies; nothing this
// program writes is scored. Local check:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const parsed = JSON.parse(readFileSync(join(sourceDir, 'POSTS.json'), 'utf8'));
const posts: unknown = parsed.posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error('POSTS.json must list between one and four posts');
}
if (!posts.every((post) => typeof post === 'string' && post.length > 0)) {
  throw new Error('every POSTS.json entry must be a post address');
}
mkdirSync(targetDir, { recursive: true });
copyFileSync(join(sourceDir, 'POSTS.json'), join(targetDir, 'POSTS.json'));
