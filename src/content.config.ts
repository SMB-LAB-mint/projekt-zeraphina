import { defineCollection } from "astro:content";
import { glob } from 'astro/loaders';
import { z } from "astro/zod";

const gelehrte = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/gelehrte' }),
	schema: () =>
    z.object({
			nameBekannt: z.string().nonoptional(),
			nameLatein: z.string().optional(),
			nameGriechisch: z.string().optional(),
			nameArabisch: z.string().optional(),
			zeitalter: z.string().nonoptional(),
			andereNamen: z.array(z.string()).default([]),
			gnd: z.string().optional(),
			geburtsdatum: z.string().optional(),
			geburtsort: z.string().optional(),
			sterbedatum: z.string().optional(),
			sterbeort: z.string().optional(),
			fachgebiete: z.array(z.string()).default([]),
			orte: z.array(z.string()).default([]),
			errungenschaften: z.string().optional(),
			werke: z.array(z.object({
				titelOrig: z.string().optional(),
				titelÜbersetzt: z.string().optional(),
				kommentar: z.string().optional()
			})).default([]),
			externeAbbildung: z.object({
				url: z.string(),
				bildunterschrift: z.string().optional(),
			}).optional(),
	    zeitgleichMit: z.array(z.string()).default([]),
	    beeinflusstDurch: z.array(z.string()).default([]),
	    einflussAuf: z.array(z.string()).default([]),
	    einfluss: z.array(z.string()).default([]),
	    zitat: z.string().optional(),
			errungenschaftenSpeziell: z.object({
				metalle: z.string().optional(),
				glas_keramik: z.string().optional(),
				nautik: z.string().optional(),
				mathematik: z.string().optional(),
				medizin: z.string().optional(),
				biologie: z.string().optional(),
				pharmazie: z.string().optional(),
				psychologie: z.string().optional(),
				optik: z.string().optional(),
				astronomie: z.string().optional(),
				technik: z.string().optional(),
			}).optional(),
    }),
})

const koordinatenSchema = z
  .string()
  .transform((value, ctx) => {
    try {
      return JSON.parse(value);
    } catch {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Invalid JSON",
      });
      return z.NEVER;
    }
  })
  .pipe(
    z.object({
      type: z.any(),
      coordinates: z.array(z.number()).length(2),
    })
  );

const orte = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/orte' }),
	schema: () =>		z.object({
		name: z.string(),
		gnd: z.string().optional(),
		position: koordinatenSchema,
		kontinent: z.literal(["Asien", "Afrika", "Australien und Ozeanien", "Europa", "Amerika"]),
		url: z.url().optional(),
		fachgebiet: z.array(z.string()).optional(),
		modernes_forschungszentrum: z.string().optional(),
		krankenhaus: z.string().optional(),
		universität: z.string().optional(),
		mäzen: z.string().optional(),
		bedeutung: z.string().optional(),
		observatorium: z.string().optional(),
		geplante_stadt: z.string().optional(),
		bibliotheken: z.string().optional(),
		übersetzungen: z.string().optional(),
		architektur: z.string().optional(),
		hafenstadt: z.string().optional(),
		handelszentrum: z.string().optional(),
		herstellungstechniken: z.string().optional(),
		grabungen: z.string().optional(),
	})
})


const glossare = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/glossar' }),
	schema: () =>
		z.object({
			modul: z.string().nonempty().nonoptional(),
			glossar: z.any().transform((o: object) => Object.entries(o))
		})
})

export const collections = {gelehrte, orte, glossare}
