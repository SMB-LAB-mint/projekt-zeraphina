import { defineCollection } from "astro:content";
import { gelehrteLoader, glossarLoader, orteLoader } from "./content/loader"

// 4. Define a `loader` and `schema` for each collection
const gelehrte = defineCollection({
	loader: gelehrteLoader()
})

const orte = defineCollection({
	loader: orteLoader()
})

const glossar = defineCollection({
	loader: glossarLoader()
})

// 5. Export a single `collections` object to register your collection(s)
export const collections = {gelehrte, orte, glossar}
