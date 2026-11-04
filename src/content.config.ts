import { defineCollection } from "astro:content";
import { antikeGelehrteLoader, gelehrteLoader, glossarLoader, neuzeitlicheGelehrteLoader, orteLoader } from "./content/loader"

const gelehrte = defineCollection({
	loader: gelehrteLoader()
})

const antikeGelehrte = defineCollection({
	loader: antikeGelehrteLoader()
})

const neuzeitlicheGelehrte = defineCollection({
	loader: neuzeitlicheGelehrteLoader()
})

const orte = defineCollection({
	loader: orteLoader()
})

const glossar = defineCollection({
	loader: glossarLoader()
})

export const collections = {gelehrte, antikeGelehrte, neuzeitlicheGelehrte, orte, glossar}
