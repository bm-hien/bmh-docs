import { defineConfig } from 'astro/config';

const [owner, repository] = (process.env.GITHUB_REPOSITORY ?? '').split('/');
const isUserOrOrganizationSite = repository?.toLowerCase() === `${owner?.toLowerCase()}.github.io`;
const base = process.env.PUBLIC_BASE_PATH
  ?? (repository && !isUserOrOrganizationSite ? `/${repository}` : '/');
const site = process.env.SITE_URL
  ?? (owner && repository ? `https://${owner}.github.io` : 'http://localhost:4321');

export default defineConfig({
  output: 'static',
  site,
  base,
  trailingSlash: 'always',
});
