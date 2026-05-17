import { defineConfig } from "vite";

export default defineConfig({
  server: {
    allowedHosts: [
      "www.unikaexchange.com",
      "unikaexchange.com",
      ".unikaexchange.com",
    ],
  },
});
