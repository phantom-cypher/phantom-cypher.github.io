import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

function resolveBasePath() {
  if (process.env.VITE_BASE_PATH) {
    return process.env.VITE_BASE_PATH
  }
  const ghRepo = process.env.GITHUB_REPOSITORY
  if (ghRepo) {
    const repoName = ghRepo.split('/')[1]
    if (repoName && !repoName.endsWith('.github.io')) {
      return `/${repoName}/`
    }
  }
  return '/'
}

// https://vite.dev/config/
export default defineConfig({
  base: resolveBasePath(),
  plugins: [react()],
  server: {
    port: 5173,
    host: true
  }
})
