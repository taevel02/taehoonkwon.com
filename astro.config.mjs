import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import { unified } from "@astrojs/markdown-remark";

export default defineConfig({
  site: "https://taehoonkwon.com",
  output: "static",
  redirects: {
    "/archives/12": { status: 301, destination: "/the-idea-of-a-university" },

    "/archives": { status: 301, destination: "/" },
    "/writing": { status: 301, destination: "/" },
    "/products": { status: 301, destination: "/about" },
    "/products/web/alpha-signals": { status: 301, destination: "/about#projects" },
  },
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    processor: unified({ remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] }),
    shikiConfig: {
      themes: { light: "vitesse-light", dark: "vitesse-dark" },
    },
  },
});
