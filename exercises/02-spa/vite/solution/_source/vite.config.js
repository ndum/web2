import { defineConfig } from 'vite'

// Vite calls the function with the mode, development for npm run dev, production for the build and the preview
export default defineConfig(({ mode }) => ({
  // GitHub Pages serves the build from the folder of the repo, and the router of part 6 needs this absolute path.
  // The dev server and the tests stay at /.
  base: mode === 'production' ? '/lorraine-commons/' : '/',
  server: {
    // Vite forwards requests to /items to the small server, so app and catalog share one origin.
    // The preview uses the same rules unless it gets rules of its own.
    proxy: {
      '/items': 'http://localhost:3000',
    },
  },
}))
