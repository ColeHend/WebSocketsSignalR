import { defineConfig } from "vite";
import solidPlugin from "vite-plugin-solid";
import devtools from "solid-devtools/vite";

export default defineConfig({
  plugins: [devtools(), solidPlugin()],
  server: {
    port: 3000,
    proxy: {
      "/hubs/chatHub": {
        target: "http://localhost:5000",
        ws: true,
        changeOrigin: true,
      },
    },
  },
  build: {
    target: "esnext",
    outDir: "../wwwroot",
    emptyOutDir: true,
    assetsDir: "assets",
  },
  base: "/",
});
