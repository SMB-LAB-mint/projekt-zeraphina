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
						weight: "normal",
						style: "normal",
					},
					{
						src: ["./src/assets/fonts/MIGrotesk-Bold.otf"],
						weight: "Bold",
						style: "normal",
					},
					{
						src: ["./src/assets/fonts/MIGrotesk-ExtraBold.otf"],
						weight: "ExtraBold",
						style: "normal",
					},
					{
						src: ["./src/assets/fonts/MIGrotesk-Extended-Light.ttf"],
						weight: "Light",
						style: "normal",
					},
					{
						src: ["./src/assets/fonts/MIGrotesk-Italic.otf"],
						weight: "normal",
						style: "italic",
					},
				],
			},
		},
	],
	redirects: {

	}
});
