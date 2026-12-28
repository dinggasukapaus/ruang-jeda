import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// GitHub Pages: repo project site -> base '/<repo>' (default '/ruang-jeda'),
// user/org site (owner.github.io) -> base '/'.
// Override with PAGES_BASE / PAGES_SITE if needed.
const repo = process.env.GITHUB_REPOSITORY ?? '';
const [owner, repoName] = repo.split('/');
const isUserSite = Boolean(owner && repoName && repoName === `${owner}.github.io`);

const site =
  process.env.PAGES_SITE ??
  (owner ? `https://${owner}.github.io` : 'https://username.github.io');
const base =
  process.env.PAGES_BASE ??
  (repoName ? (isUserSite ? '/' : `/${repoName}`) : '/ruang-jeda');

export default defineConfig({
  output: 'static',
  site,
  base,
  vite: {
    plugins: [tailwindcss()],
  },
});
