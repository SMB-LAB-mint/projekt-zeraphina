import { getCollection } from "astro:content"

async function getNameFromID(id: string): Promise<string>  {
	const gelehrte = await getCollection("gelehrte");
	return gelehrte.find((g) => g.data.gndId == id)!.data.commonName
}

export async function escapeIDs(text: string) {
	const regex = new RegExp("!GND:\\d+", "g")
	const matches = text.matchAll(regex)

	for (let match of matches) {
		let id_cleaned = match[0].replace("!GND:", "").trim()
		let name = await getNameFromID(id_cleaned);
		text = text.replaceAll(match[0], `<a href='/resolve/gnd/${id_cleaned}'>${name}</a>`)
	}

	return text
}
