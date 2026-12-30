import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    server: {
      entry: "server",
    },
  },
  // ...your existing plugins or settings
  server: {
    allowedHosts: ['sb-5ohamq97difa.vercel.run']
  },
});
