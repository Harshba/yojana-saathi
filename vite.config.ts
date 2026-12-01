import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
base: "/yojana-saathi/",
plugins: [react()],
resolve: {
alias: {
"@": fileURLToPath(new URL("./src", import.meta.url)),
},
},
server: {
port: 5173,
proxy: {
"/api": {
target: "https://yojana-saathi-n7xo.onrender.com",
changeOrigin: true,
},
},
},
build: {
outDir: "dist",
sourcemap: false,
},
});
