import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
export default defineConfig({site:'https://hhhanqi.github.io',output:'static',build:{format:'file'},integrations:[react()]});
