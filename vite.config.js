import process from "node:process"
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const date = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit'
}).format(new Date(process.env.SITE_COMMIT_DATE || Date.now())).replaceAll('-', '/')

export default defineConfig({
  plugins: [react()],
  define: { 'import.meta.env.VITE_BUILD_DATE': JSON.stringify(date) },
  base: '/'
})
