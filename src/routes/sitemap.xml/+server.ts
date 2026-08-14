import { DATA_CIVIL_PROCEDURE } from '../civil-procedure/data';
import { DATA_CRIMINAL_PROCEDURE } from '../criminal-procedure/data';
import { DATA_APPELLATE_PROCEDURE } from '../appellate-procedure/data';
import { DATA_EVIDENCE } from '../evidence/data';
import type { PROCEDURE_TYPE } from '../../types';

export const prerender = true;

const SITE_URL = 'https://mainecourtrules.org';

const PROCEDURES: { slug: string; data: PROCEDURE_TYPE[] }[] = [
	{ slug: '/civil-procedure', data: DATA_CIVIL_PROCEDURE },
	{ slug: '/criminal-procedure', data: DATA_CRIMINAL_PROCEDURE },
	{ slug: '/appellate-procedure', data: DATA_APPELLATE_PROCEDURE },
	{ slug: '/evidence', data: DATA_EVIDENCE }
];

export function GET() {
	const paths = [
		'/',
		'/changelog/',
		...PROCEDURES.flatMap(({ slug, data }) => [
			`${slug}/`,
			...data.flatMap((chapter) =>
				chapter.rules.filter((rule) => !rule.isNotLink).map((rule) => `${slug}/${rule.slug}/`)
			)
		])
	];

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((path) => `\t<url>\n\t\t<loc>${SITE_URL}${path}</loc>\n\t</url>`).join('\n')}
</urlset>
`;

	return new Response(body, {
		headers: { 'Content-Type': 'application/xml' }
	});
}
