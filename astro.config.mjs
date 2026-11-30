import {defineConfig} from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: process.env.SITE_URL ?? 'https://viwelta-playground.batako.net',
  output: 'static',
  trailingSlash: 'always',
  devToolbar: {enabled: false},
  integrations: [sitemap({
    filter: page => new URL(page).pathname !== '/',
    i18n: {defaultLocale: 'en', locales: {en: 'en', ja: 'ja'}},
  })],
});
