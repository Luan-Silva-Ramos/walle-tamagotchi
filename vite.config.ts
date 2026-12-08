import { defineConfig } from 'vite';

// base relativa: o mesmo build funciona na Vercel (raiz) e no GitHub Pages (/nome-do-repo/).
export default defineConfig({ base: './' });
