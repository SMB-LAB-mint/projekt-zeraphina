import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'node:path';

export default defineConfig({
  plugins: [
    tailwindcss(),
	],
	build: {
		input: {
			main: resolve(import.meta.dirname, "index.html"),
			gelehrte: resolve(import.meta.dirname, "gelehrte.html"),
		},
		rolldownOptions: {
			output: {
				codeSplitting: true
			}
		}
  }
})
