// @ts-check
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";

const setLayout = () => {
  return function (_, file) {
    file.data.astro.frontmatter.layout =
      file.data.astro.frontmatter.layout || "../../layouts/Layout.astro";
  };
};

// https://astro.build/config
export default defineConfig({
	vite: {
		plugins: [tailwindcss()],
		server: {
			ws: false,
		}
	},
	fonts: [
		{
			provider: fontProviders.local(),
			name: "MI Grotesk",
			cssVariable: "--font-mi-grotesk",
			options: {
				variants: [
					{
						src: ["./src/assets/fonts/MIGrotesk-Extended.ttf"],
						weight: 400,
						style: "normal",
					},
					{
						src: ["./src/assets/fonts/MIGrotesk-Bold.otf"],
						weight: 500,
						style: "normal",
					},
					{
						src: ["./src/assets/fonts/MIGrotesk-ExtraBold.otf"],
						weight: 600,
						style: "normal",
					},
					{
						src: ["./src/assets/fonts/MIGrotesk-Extended-Light.ttf"],
						weight: 200,
						style: "normal",
					},
					{
						src: ["./src/assets/fonts/MIGrotesk-Italic.otf"],
						weight: 400,
						style: "italic",
					},
				],
			},
		},
	],
	redirects: {

	}
});
