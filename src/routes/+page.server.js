import { IG_FEED_URL } from '$env/static/private';

export const load = async () => {
	let instagramData;
	try {
		const resp = await fetch(IG_FEED_URL);
		instagramData = await resp.json();
	} catch (e) {
		console.error(e);
		instagramData = {};
	}

	return {
		instagramData
	};
};
