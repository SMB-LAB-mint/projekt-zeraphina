import { getCollection } from "astro:content";

const glossar = await getCollection("glossar");

export function createGlossaryElements(content: string): string {
	for (const item of glossar) {
		const term = item.data.term
		const explanation = item.data.explanation

		content.replaceAll(term, `<span title="${explanation}">${term}</span>`)
	}

	return content
}
