import { cpSync, existsSync, readdirSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, resolve } from 'node:path';

const root = process.cwd();
const articlesDirectory = resolve(root, 'articles');
const templateDirectoryName = 'article Template';
const mystExecutable = resolve(root, 'node_modules/.bin/myst');
const outputDirectory = resolve(root, '_build/html/articles');

const articleDirectories = readdirSync(articlesDirectory, { withFileTypes: true })
  .filter(
    (entry) =>
      entry.isDirectory() &&
      entry.name !== templateDirectoryName &&
      existsSync(join(articlesDirectory, entry.name, 'myst.yml')),
  )
  .map((entry) => entry.name)
  .sort();

if (existsSync(outputDirectory)) {
  for (const entry of readdirSync(outputDirectory, { withFileTypes: true })) {
    if (entry.isDirectory() && !articleDirectories.includes(entry.name)) {
      rmSync(join(outputDirectory, entry.name), { recursive: true, force: true });
    }
  }
}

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

  const figuresDirectory = join(articleDirectory, 'figures');
  if (existsSync(figuresDirectory)) {
    cpSync(figuresDirectory, join(outputDirectory, article, 'figures'), {
      recursive: true,
    });
  }
}
