import { getCollection } from "astro:content";
export async function GET() {
	const orte = await getCollection("orte");
	const features = orte.filter((ort) => {
		return !(ort.data.position.coordinates.every((n) => n == 0))
	}).map((ort) => {return {
		type: "Feature",
		properties: { name: ort.id, label: ort.data.name  },
		geometry: {
			type: "Point",
			coordinates: ort.data.position.coordinates
		}
	}})

  return new Response(
    JSON.stringify({
      type: "FeatureCollection",
			features
		}),
  );
}
