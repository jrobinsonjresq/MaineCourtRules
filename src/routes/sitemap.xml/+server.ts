import { DATA_CIVIL_PROCEDURE, LASTMOD_CIVIL_PROCEDURE } from '../civil-procedure/data';
import { DATA_CRIMINAL_PROCEDURE, LASTMOD_CRIMINAL_PROCEDURE } from '../criminal-procedure/data';
import { DATA_APPELLATE_PROCEDURE, LASTMOD_APPELLATE_PROCEDURE } from '../appellate-procedure/data';
import { DATA_EVIDENCE, LASTMOD_EVIDENCE } from '../evidence/data';
import type { PROCEDURE_TYPE } from '../../types';

export const prerender = true;

const SITE_URL = 'https://mainecourtrules.org';

// Dates the site's non-rule pages last changed materially.
const LASTMOD_HOME = '2026-08-14';
const LASTMOD_CHANGELOG = '2026-12-02';
const LASTMOD_PRIVACY = '2026-08-19';

const PROCEDURES: { slug: string; data: PROCEDURE_TYPE[]; lastmod: string }[] = [
	{ slug: '/civil-procedure', data: DATA_CIVIL_PROCEDURE, lastmod: LASTMOD_CIVIL_PROCEDURE },
	{
		slug: '/criminal-procedure',
		data: DATA_CRIMINAL_PROCEDURE,
		lastmod: LASTMOD_CRIMINAL_PROCEDURE
	},
	{
		slug: '/appellate-procedure',
		data: DATA_APPELLATE_PROCEDURE,
		lastmod: LASTMOD_APPELLATE_PROCEDURE
	},
	{ slug: '/evidence', data: DATA_EVIDENCE, lastmod: LASTMOD_EVIDENCE }
];

type Entry = { path: string; lastmod: string };

export function GET() {
	const entries: Entry[] = [
		{ path: '/', lastmod: LASTMOD_HOME },
		{ path: '/changelog/', lastmod: LASTMOD_CHANGELOG },
		{ path: '/privacy/', lastmod: LASTMOD_PRIVACY }
	];

	for (const { slug, data, lastmod: fallback } of PROCEDURES) {
		const rules = data.flatMap((chapter) =>
			chapter.rules
				.filter((rule) => !rule.isNotLink)
				.map((rule) => ({
					path: `${slug}/${rule.slug}/`,
					lastmod: rule.lastmod ?? fallback
				}))
		);

		// The landing page lists every rule, so it is as fresh as its freshest rule.
		const landing = rules.reduce((max, r) => (r.lastmod > max ? r.lastmod : max), fallback);

		entries.push({ path: `${slug}/`, lastmod: landing }, ...rules);
	}

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
	.map(
		({ path, lastmod }) =>
			`\t<url>\n\t\t<loc>${SITE_URL}${path}</loc>\n\t\t<lastmod>${lastmod}</lastmod>\n\t</url>`
	)
	.join('\n')}
</urlset>
`;

	return new Response(body, {
		headers: { 'Content-Type': 'application/xml' }
	});
}
