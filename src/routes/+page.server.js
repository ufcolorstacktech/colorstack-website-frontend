import { IG_FEED_URL } from '$env/static/private';

const url = IG_FEED_URL;
let instagramData = InstagramFallback;

export const load = async () => {
	try {
		const resp = await fetch(url);
		instagramData = await resp.json();
	} catch (e) {
		console.error(e);
	}

	return {
		instagramData
	};
};
