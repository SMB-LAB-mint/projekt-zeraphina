import {config, Map} from '@maptiler/sdk';

// Configure your API key
config.apiKey = 'uG0vT4pMZ2q6ZWPzV3OX';

let m = new Map({
	    container: "map-widget",
	    style: "https://api.maptiler.com/maps/01a0b44d-c9ba-708b-99b5-17d458bce2a3/style.json?key=" + config.apiKey,
	    center: [20.048, 33.493],
			zoom: 4,
		logoPosition: "top-right",
	    projection: "globe"
	});

console.log(m)
