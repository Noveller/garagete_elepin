import { defineConfig } from 'vite'
import { globSync } from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const htmlFiles = globSync('**/*.html', {
  cwd: __dirname,
  ignore: ['node_modules/**'],
})

const input = Object.fromEntries(
  htmlFiles.map((file) => [
    file.replace(/\.html$/, ''),
    path.resolve(__dirname, file),
  ])
)

export default defineConfig({
  build: {
    rollupOptions: { input },
  },
})
