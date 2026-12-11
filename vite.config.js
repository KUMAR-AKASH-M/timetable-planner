import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Project Pages serves this app under /timetable-planner/, so asset URLs
  // must carry that prefix. Without this base, a rebuild emits /assets/...
  // which 404s at the domain root and the page renders blank.
  base: '/timetable-planner/',
  plugins: [react()],
})
