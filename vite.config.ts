import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";

// Change this if you rename the repository.
// For https://<user>.github.io/Website-Refresh-Project/ the base must be "/Website-Refresh-Project/".
export default defineConfig({
  base: "/Website-Refresh-Project/",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
