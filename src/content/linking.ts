import { getCollection } from "astro:content"

async function getNameFromID(id: string): Promise<string> {
	const gelehrte = await getCollection("gelehrte");
	const antikeGelehrte = await getCollection("antikeGelehrte");
	const nzGelehrte = await getCollection("neuzeitlicheGelehrte");
	const orte = await getCollection("orte");
	const gName = gelehrte.find((g) => g.data.gndId == id)?.data.commonName;
	const agName = antikeGelehrte.find((g) => g.data.gndId == id)?.data.commonName;
	const nzgName = nzGelehrte.find((g) => g.data.gndId == id)?.data.commonName;
	const oName = orte.find((g) => g.data.id == id)?.data.name;
	if (gName) {
		return gName
	} else if (agName) {
		return agName
	}
	else if(oName) {
		return oName
	}	else if(nzgName) {
		return nzgName
	}	else {
		throw new Error(`Could not find an entry for ${id}`)
	}
}

export async function escapeIDs(text: string) {
	const regex = new RegExp("!GND:[\\d | X | \\- ]+", "g")
	const matches = text.matchAll(regex)

	const comment_regex = new RegExp("\\*[^!]*\\*", "g")

	text = text.replaceAll(comment_regex, "")

	text = text.replaceAll("~", " ");

	for (let match of matches) {
		let id_cleaned = match[0].replace("!GND:", "").trim()
		let name = await getNameFromID(id_cleaned);
		text = text.replaceAll(match[0], `<a href='/resolve/gnd/${id_cleaned}'>${name}</a>`)
	}

	const italic_regex = new RegExp("#[^#]*#", "g")
	const italics_matches = text.matchAll(italic_regex)

	for (let match of italics_matches) {
		let text_cleaned = match[0].replaceAll("#", "").trim()
		text = text.replaceAll(match[0], `<i>${text_cleaned}</i>`)
	}

	return text
}
