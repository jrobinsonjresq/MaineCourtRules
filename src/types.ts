export type PROCEDURE_TYPE = {
	id: string;
	name: string;
	rules: {
		slug: string;
		/** ISO date (yyyy-mm-dd) this rule's text last changed. Omit to inherit the
		 *  procedure's `LASTMOD_<PROCEDURE>` constant. Drives <lastmod> in sitemap.xml. */
		lastmod?: string;
		id: string;
		name: string;
		description?: string;
		note?: string;
		isNotLink?: boolean;
	}[];
};
