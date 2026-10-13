export function escapeIDs(text: string): string {
	const regex = new RegExp("!GND:\\d+", "g")
	const matches = text.matchAll(regex)

	for (let match of matches) {
		let id_cleaned = match[0].replace("!GND:", "").trim()
		text = text.replaceAll(match[0], `<a href='/resolve/gnd/${id_cleaned}>LINK</a>`)
	}

	return text
}
