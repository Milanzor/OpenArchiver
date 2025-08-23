import 'dotenv/config';

export const searchConfig = {
	host: process.env.MEILI_HOST || 'http://meilisearch:7700',
	apiKey: process.env.MEILI_MASTER_KEY || '',
};
