/**
 * Records org-level network attribution for page views.
 *
 * The question this answers is "which institutions read these rules" — not
 * "who." It logs the visitor's network (ASN and its registered organization
 * name) and coarse geography, and deliberately never records the client IP
 * address or user agent.
 *
 * `asn` and `asOrganization` come from `request.cf` and are available on every
 * Cloudflare plan. Note that they describe the network a request arrived from,
 * which is the office or carrier network — someone reading from home or a phone
 * appears as their consumer ISP, so courthouse traffic is the only institutional
 * traffic this can see.
 *
 * Writes go to Workers Analytics Engine via the SITE_ANALYTICS binding. If the
 * binding is absent (local `pnpm dev`, or a deploy before the binding is
 * configured) the middleware quietly does nothing.
 */

// Static files are excluded by _routes.json, but a request that slips past it
// should not become a data point either.
const ASSET_PATH =
	/\.(css|js|mjs|map|svg|png|jpe?g|webp|avif|ico|woff2?|ttf|wasm|json|txt|xml|pf_meta|pf_index|pf_fragment)$/i;

/** @param {any} context */
export async function onRequest(context) {
	const { request, next, env } = context;
	const response = await next();

	// Logging must never be able to break a page.
	try {
		if (!env?.SITE_ANALYTICS || request.method !== 'GET' || response.status !== 200) {
			return response;
		}

		const { pathname } = new URL(request.url);
		if (ASSET_PATH.test(pathname)) return response;

		const cf = request.cf ?? {};
		// Analytics Engine caps an index at 96 bytes and allows exactly one.
		const org = String(cf.asOrganization ?? 'unknown').slice(0, 96);

		env.SITE_ANALYTICS.writeDataPoint({
			indexes: [org],
			blobs: [
				org,
				String(cf.asn ?? ''),
				String(cf.country ?? ''),
				String(cf.region ?? ''),
				String(cf.city ?? ''),
				pathname,
				cf.botManagement?.verifiedBot ? 'bot' : 'human'
			],
			doubles: [1]
		});
	} catch {
		// Swallow: a failed write is not worth a failed page view.
	}

	return response;
}
