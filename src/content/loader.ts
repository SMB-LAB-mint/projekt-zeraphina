// 1. Import the `Loader` type and any other dependencies needed
import type { Loader } from "astro/loaders";
import { z } from "astro/zod";
import { FileSystemCache, NodeFetchCache } from "node-fetch-cache";
import { commonNameToID } from "./nameHandling";
import { loadSheet } from "./googleSheets";

const fetch = NodeFetchCache.create({
	cache: new FileSystemCache({ ttl: undefined }),
	shouldCacheResponse: (resp) => !resp.url.includes("google"),
});

export function gelehrteLoader() {
	return {
		name: "gelehrte-loader",
		load: async ({ config, store, logger, watcher }) => {
			const sheet = await loadSheet(
				"1wOtVYqerMXV6lofngYYXtOWv8YN5Hn_n9FXsOvs6W9U",
				"A1:AZ200"
			);
			const row0: any = sheet![0];
			store.clear();

			for (let i = 1; i < sheet!.length; i++) {
				let row_raw: any = sheet![i];

				const row = Object.assign(
					// @ts-ignore
					...row0.map((k, i) => ({ [k]: row_raw[i] ? row_raw[i] : "" })),
				);

				const id = row["ID"];

				store.set({
					id: commonNameToID(row["Name (bekannte Form)"]),
					data: {
						id: row["ID"],
						commonName: row["Name (bekannte Form)"],
						latinName: row["Name (latinisiert)"],
						arabicName: row["Name (arabisch, langform, Umschrift)"],
						otherNames: row["Andere Namen"].split(";"),
						gndId: id.startsWith("GND:") ? id.replace("GND:", "") : null,
						wdId: id.startsWith("WD:") ? id.replace("WD:", "") : null,

						quote: row["Zitate"],

						lifeInfo: {
							birthDate: row["Geburtsdatum"],
							birthPlace: row["Geburtsort"],
							deathDate: row["Sterbedatum"],
							deathPlace: row["Sterbeort"],
						},
						areas: row["Fachgebiete"].split(";"),
						places: row["Orte"].split(";"),

						accomplishments: {
							general: row["Errungenschaften (allgemein)"].split(";"),
							metal: row["M1 Metalle"].split(";"),
							ceramics: row["M2 Glas / Keramik"].split(";"),
							cartography: row["M3 Nautik"].split(";"),
							maths: row["M4-1 Dreiecke und Zahlen"].split(";"),
							medicine: row["M5-1 Medizin und Körper"].split(";"),
							biology: row["M5-2 Biologie  Flora und Fauna"].split(";"),
							pharmaceutics: row["M5-3 Botanik und Pharmazie"].split(";"),
							optics: row["M6 Optik"].split(";"),
							astronomy: row["M7 Astronomie"].split(";"),
						},

						works: row["Bedeutende Werke"].split(";"),
						externalImage: row["Externe Abbildung"].split(";"),

						contemporaries: row["Weggefährten / zeitgleich mit"].split(";"),
						influencedBy: row["Beeinflusst durch"].split(";"),
						influenceOn: row["Einfluss"].split(";"),
					},
				});
			}
		},

		schema: z.object({
			id: z.string().optional(),
			commonName: z.string(),
			latinName: z.string().optional(),
			arabicName: z.string().optional(),
			otherNames: z.array(z.string()),
			gndId: z.string().optional(),
			wdId: z.string().optional(),
			lifeInfo: z.object({
				birthDate: z.string().optional(),
				birthPlace: z.string().optional(),
				deathDate: z.string().optional(),
				deathPlace: z.string().optional(),
			}),
			quote: z.string().optional(),
			areas: z.array(z.string()),
			places: z.array(z.string()),

			accomplishments: z.object({
				general: z.array(z.string()).optional(),
				metal: z.array(z.string()).optional(),
				ceramics: z.array(z.string()).optional(),
				cartography: z.array(z.string()).optional(),
				maths: z.array(z.string()).optional(),
				medicine: z.array(z.string()).optional(),
				biology: z.array(z.string()).optional(),
				pharmaceutics: z.array(z.string()).optional(),
				psychology: z.array(z.string()).optional(),
				optics: z.array(z.string()).optional(),
				astronomy: z.array(z.string()).optional(),
				engineering: z.array(z.string()).optional(),
			}),

			works: z.array(z.string()),
			externalImage: z.array(z.string()),
			contemporaries: z.array(z.string()),
			influencedBy: z.array(z.string()),
			influenceOn: z.array(z.string()),
		}),
	} satisfies Loader;
}

export function antikeGelehrteLoader() {
	return {
		name: "antike-gelehrte-loader",
		load: async ({ config, store, logger, watcher }) => {
			const sheet = await loadSheet(
				"1aUhqiXMj6QG7ak6Fvhn1X6racrz8Y3ynmcVttuENDlI",
				"A1:AZ100"
			);
			const row0: any = sheet![0];
			store.clear();

			for (let i = 1; i < sheet!.length; i++) {
				let row_raw: any = sheet![i];

				const row = Object.assign(
					// @ts-ignore
					...row0.map((k, i) => ({ [k]: row_raw[i] ? row_raw[i] : "" })),
				);

				const id = row["ID"];

				store.set({
					id: commonNameToID(row["Name (bekannte Form)"]),
					data: {
						id: row["ID"],
						commonName: row["Name (bekannte Form)"] ?? "",
						latinName: row["Name (lateinisch)"]?? "",
						greekName: row["Name (griechisch)"]?? "",
						arabicName: row["Name (arabisch, langform, Umschrift)"],
						gndId: id.startsWith("GND:") ? id.replace("GND:", "") : null,
						wdId: id.startsWith("WD:") ? id.replace("WD:", "") : null,
						lifeInfo: {
							birthDate: row["Geburtsdatum"],
							birthPlace: row["Geburtsort"],
							deathDate: row["Sterbedatum"],
							deathPlace: row["Sterbeort"],
						},
						areas: row["Fachgebiete"].split(";"),
						places: row["Orte"].split(";"),
						quote: row["Zitate"],

						accomplishments: {
							general: row["Errungenschaften (allgemein)"].split(";"),
							metal: row["M1 Metalle"].split(";"),
							ceramics: row["M2 Glas / Keramik"].split(";"),
							cartography: row["M3 Nautik"].split(";"),
							maths: row["M4-1 Dreiecke und Zahlen"].split(";"),
							medicine: row["M5-1 Medizin und Körper"].split(";"),
							biology: row["M5-2 Biologie  Flora und Fauna"].split(";"),
							pharmaceutics: row["M5-3 Botanik und Pharmazie"].split(";"),
							optics: row["M6 Optik"].split(";"),
							astronomy: row["M7 Astronomie"].split(";"),
						},

						works: row["Bedeutende Werke"].split(";"),
						externalImage: row["Externe Abbildung"].split(";"),

						contemporaries: row["Weggefährten / zeitgleich mit"].split(";"),
						influencedBy: row["Beeinflusst durch"].split(";"),
						influenceOn: row["Einfluss"].split(";"),
					},
				});
			}
		},

		schema: z.object({
			id: z.string().optional(),
			commonName: z.string(),
			latinName: z.string().optional(),
			arabicName: z.string().optional(),
			gndId: z.string().optional(),
			wdId: z.string().optional(),
			lifeInfo: z.object({
				birthDate: z.string().optional(),
				birthPlace: z.string().optional(),
				deathDate: z.string().optional(),
				deathPlace: z.string().optional(),
			}),

			areas: z.array(z.string()),
			places: z.array(z.string()),
			quote: z.string().optional(),

			accomplishments: z.object({
				general: z.array(z.string()).optional(),
				metal: z.array(z.string()).optional(),
				ceramics: z.array(z.string()).optional(),
				cartography: z.array(z.string()).optional(),
				maths: z.array(z.string()).optional(),
				medicine: z.array(z.string()).optional(),
				biology: z.array(z.string()).optional(),
				pharmaceutics: z.array(z.string()).optional(),
				psychology: z.array(z.string()).optional(),
				optics: z.array(z.string()).optional(),
				astronomy: z.array(z.string()).optional(),
				engineering: z.array(z.string()).optional(),
			}),

			works: z.array(z.string()),
			externalImage: z.array(z.string()),
			contemporaries: z.array(z.string()),
			influencedBy: z.array(z.string()),
			influenceOn: z.array(z.string()),
		}),
	} satisfies Loader;
}

export function neuzeitlicheGelehrteLoader() {
	return {
		name: "neuzeitliche-gelehrte-loader",
		load: async ({ config, store, logger, watcher }) => {
			const sheet = await loadSheet(
				"1ohwkwdnja_-0XAgMUSbjgyd9fzOocdPtvB6CUVMGfY0",
				"A1:AZ100"
			);
			const row0: any = sheet![0];
			store.clear();

			for (let i = 1; i < sheet!.length; i++) {
				let row_raw: any = sheet![i];

				const row = Object.assign(
					// @ts-ignore
					...row0.map((k, i) => ({ [k]: row_raw[i] ? row_raw[i] : "" })),
				);

				const id = row["ID"];

				store.set({
					id: commonNameToID(row["Name (bekannte Form)"]),
					data: {
						id: row["ID"],
						commonName: row["Name (bekannte Form)"] ?? "",
						latinName: row["Name (lateinisch)"]?? "",
						gndId: id.startsWith("GND:") ? id.replace("GND:", "") : null,
						wdId: id.startsWith("WD:") ? id.replace("WD:", "") : null,
						lifeInfo: {
							birthDate: row["Geburtsdatum"],
							birthPlace: row["Geburtsort"],
							deathDate: row["Sterbedatum"],
							deathPlace: row["Sterbeort"],
						},
						areas: row["Fachgebiete"].split(";"),
						places: row["Orte"].split(";"),
						quote: row["Zitate"],
						externalInformation: row["Externe Informationen"].split(";"),

						accomplishments: {
							general: row["Errungenschaften (allgemein)"].split(";"),
							metal: row["M1 Metalle"].split(";"),
							ceramics: row["M2 Glas / Keramik"].split(";"),
							cartography: row["M3 Nautik"].split(";"),
							maths: row["M4-1 Dreiecke und Zahlen"].split(";"),
							medicine: row["M5-1 Medizin und Körper"].split(";"),
							biology: row["M5-2 Biologie  Flora und Fauna"].split(";"),
							pharmaceutics: row["M5-3 Botanik und Pharmazie"].split(";"),
							optics: row["M6 Optik"].split(";"),
							astronomy: row["M7 Astronomie"].split(";"),
						},

						works: row["Bedeutende Werke"].split(";"),
						externalImage: row["Externe Abbildung"].split(";"),
						contemporaries: row["Weggefährten / zeitgleich mit"].split(";"),
						influencedBy: row["Beeinflusst durch"].split(";"),
						influenceOn: row["Einfluss"].split(";"),
					},
				});
			}
		},

		schema: z.object({
			id: z.string().optional(),
			commonName: z.string(),
			latinName: z.string().optional(),
			arabicName: z.string().optional(),
			gndId: z.string().optional(),
			wdId: z.string().optional(),
			lifeInfo: z.object({
				birthDate: z.string().optional(),
				birthPlace: z.string().optional(),
				deathDate: z.string().optional(),
				deathPlace: z.string().optional(),
			}),
			areas: z.array(z.string()),
			places: z.array(z.string()),
			quote: z.string().optional(),
			externalInformation: z.array(z.string()),

			accomplishments: z.object({
				general: z.array(z.string()).optional(),
				metal: z.array(z.string()).optional(),
				ceramics: z.array(z.string()).optional(),
				cartography: z.array(z.string()).optional(),
				maths: z.array(z.string()).optional(),
				medicine: z.array(z.string()).optional(),
				biology: z.array(z.string()).optional(),
				pharmaceutics: z.array(z.string()).optional(),
				psychology: z.array(z.string()).optional(),
				optics: z.array(z.string()).optional(),
				astronomy: z.array(z.string()).optional(),
				engineering: z.array(z.string()).optional(),
			}),

			works: z.array(z.string()),
			externalImage: z.array(z.string()),
			contemporaries: z.array(z.string()),
			influencedBy: z.array(z.string()),
			influenceOn: z.array(z.string()),
		}),
	} satisfies Loader;
}

export function orteLoader() {
	return {
		name: "orte-loader",
		load: async ({ config, store, logger, watcher }) => {
			const sheet = await loadSheet(
				"1HRmAVE7p1ZytdiEesXuSxhEgCJO98je_7ZMFiuXILA4",
				"A1:X300"
			);

			const row0: any = sheet![0];
			store.clear();

			for (let i = 1; i < sheet!.length; i++) {
				let row_raw: any = sheet![i];

				const row = Object.assign(
					// @ts-ignore
					...row0.map((k, i) => ({ [k]: row_raw[i] ? row_raw[i] : "" })),
				);

				const id: string = row["GND-Nummer"];

				if (!id) {
					continue;
				}

				let coords = [0.0, 0.0];
				let info = "";

				try {
					let json: any = await (
						await fetch(`https://hub.culturegraph.org/entityfacts/${id}`)
					).json();
					if (json.location) {
						coords = json.location.geometry.coordinates.map(Number.parseFloat);
					} else if (json.associatedPlace) {
						let fragments = (json.associatedPlace[0]["@id"] as string).split("/");
						let gnd = fragments[fragments.length - 1];
						let json_assoc_place: any = await (
							await fetch(`https://hub.culturegraph.org/entityfacts/${gnd}`)
						).json();
						coords = json_assoc_place.location.geometry.coordinates.map(
							Number.parseFloat,
						);
					}
					try {
						info = json.biographicalOrHistoricalInformation;
					} catch {
						info = "";
					}
				} catch {
					logger.error(`Failed to fetch JSON for ${id} ${row["Bezeichnung"]}`);
					continue;
				}

				store.set({
					id: commonNameToID(row["Bezeichnung"]),
					data: {
						id,
						name: row["Label"],
						info,
						coords,
						modernesForschungszentrum: row["Modernes Forschungszentrum"],
						forschungsstandortFuer: row["Forschungsstandort"],
						kontinent: row["Kontinent"],
						externeLinks: row["Links"],
						krankenhaus: row["Krankenhaus"],
						universitaet: row["Universität"],
						maezen: row["Mäzen"],
						bedeutung: row["Bedeutung als Stadt/ Politisch Gelehrtenzirkel"],
						observatorium: row["Observatorium"],
						geplanteStadt: row["Geplante Stadt"],
						bibliotheken: row["Bibliotheken "],
						skriptorium: row["Übersetzerschulen/ Skriptorium"],
						architektur: row["Architektur/ Bauwerke"],
						hafenstadt: row["Hafenstadt"],
						handelszentrum: row["LANDWEG Handelszentrum/ Seidenstraße "],
						herstellungstechniken: row["Herstellungstechniken"],
						grabungen: row["Historische Aufarbeitung/ Grabungshistorie "],
						misc: row["Andere wichtige Vermerke "],
						objekte: row["Objekte"]
					},
				});
			}
		},

		schema: z.object({
			id: z.string().optional(),
			name: z.string(),
			kontinent: z.string(),
			info: z.string(),
			coords: z.array(z.number()).length(2),
			modernesForschungszentrum: z.string().optional(),
			externeLinks: z.string().optional(),
			forschungsstandortFuer: z.array(z.string()),
			krankenhaus: z.string().optional(),
			universitaet: z.string().optional(),
			maezen: z.string().optional(),
			bedeutung: z.string().optional(),
			observatorium: z.string().optional(),
			geplanteStadt: z.string().optional(),
			bibliotheken: z.string().optional(),
			skriptorium: z.string().optional(),
			architektur: z.string().optional(),
			hafenstadt: z.string().optional(),
			handelszentrum: z.string().optional(),
			herstellungstechniken: z.string().optional(),
			grabungen: z.string().optional(),
			misc: z.string().optional(),
			objekte: z.array(z.string()),
		}),
	} satisfies Loader;
}
