import anyAscii from "any-ascii";
// import { getCollection } from "astro:content";

export function commonNameToID(name: string): string {
	return anyAscii(name).toLowerCase().trim().replaceAll(" ", "-").replaceAll("\n", "-");
}

// export async function renderSlug(collection: "orte" | "gelehrte" , slug: string) {
// 	const coll = await getCollection(collection)
// 	const result = coll.find((item) => item.id == slug)

// 	if (result) {
// 		if (collection == "orte") {
// 			return result.data.title // TODO
// 		} else {
// 			return result.data.nameBekannt
// 		}
// 	} else {
// 		throw Error(`${slug} has no name to render`)
// 	}
// }
