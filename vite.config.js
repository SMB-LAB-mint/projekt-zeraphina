import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import {resolve} from "path";
import { globSync} from 'tinyglobby';

const root = resolve(__dirname, "src")

const input = Object.fromEntries(
  globSync('**/*.html', {
    cwd: root,
    absolute: true,
  }).map((file) => [
    file
      .slice(root.length + 1)
      .replace(/\.html$/, ''),
    file,
  ]),
)

export default defineConfig({
  plugins: [
    tailwindcss(),
	],
	root,
	input,
	build: {
		rolldownOptions: {
			output: {
				codeSplitting: true
			}
		},
		outDir: "../dist",
		emptyOutDir: true
  }
})
