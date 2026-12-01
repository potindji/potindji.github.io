import { cpSync, existsSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, resolve } from 'node:path';

const root = process.cwd();
const articlesDirectory = resolve(root, 'articles');
const mystExecutable = resolve(root, 'node_modules/.bin/myst');
const outputDirectory = resolve(root, '_build/html/articles');

const articleDirectories = readdirSync(articlesDirectory, { withFileTypes: true })
  .filter(
    (entry) =>
      entry.isDirectory() && existsSync(join(articlesDirectory, entry.name, 'myst.yml')),
  )
  .map((entry) => entry.name)
  .sort();

for (const article of articleDirectories) {
  const articleDirectory = join(articlesDirectory, article);
  execFileSync(mystExecutable, ['build', '--html'], {
    cwd: articleDirectory,
    env: {
      ...process.env,
      BASE_URL: `/articles/${article}`,
    },
    stdio: 'inherit',
  });
  cpSync(
    join(articleDirectory, '_build/html'),
    join(outputDirectory, article),
    { recursive: true },
  );
}
