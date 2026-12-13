import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  build: {
    outDir: "dist",
    cssMinify: false,
    rollupOptions: {
      input: {
        index: resolve(__dirname, "index.html"),
        japanese_home: resolve(__dirname, "japanese_home.html"),
        blog_podcast: resolve(__dirname, "blog-podcast.html")
      }
    }
  }
});