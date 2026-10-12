// 1. Import utilities from `astro:content`
import { defineCollection } from "astro:content";

// 2. Import loader(s)
import { glob, file } from "astro/loaders";

// 3. Import Zod
import { z } from "astro/zod";

import { gelehrteLoader } from "./loader"

// 4. Define a `loader` and `schema` for each collection
const gelehrte = defineCollection({
	loader: gelehrteLoader()
})

// 5. Export a single `collections` object to register your collection(s)
export const collections = { gelehrte };
