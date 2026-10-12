import { getCollection } from "astro:content";

export async function GET({ params, request }) {
	const orte = await getCollection("orte");
	const features = orte.map((ort) => {return {
		type: "Feature",
		properties: { name: ort.data.name },
		geometry: {
			type: "Point",
			coordinates: ort.data.coords
		}
	}})

  return new Response(
    JSON.stringify({
      type: "FeatureCollection",
			features
		}),
  );
}
