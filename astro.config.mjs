import { defineConfig } from 'astro/config';
console.log('NGROK_HOST:', process.env.NGROK_HOST);
export default defineConfig({
  site: 'https://hafizzzh.github.io',
  base: '/',
  server: {
    allowedHosts: process.env.NGROK_HOST
      ? [process.env.NGROK_HOST]
      : [],
  },
});