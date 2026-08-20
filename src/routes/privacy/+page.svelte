<script lang="ts">
	import Seo from '$lib/components/SEO.svelte';
	import { fade } from 'svelte/transition';
</script>

<Seo
	title="Privacy — Maine Court Rules"
	description="What this site collects, what it doesn't, and why."
/>

<div id="content-structure" in:fade>
	<div id="content-main">
		<h1 class="title">PRIVACY</h1>
		<div class="body">
			<p>
				This site runs on Cloudflare Pages. It sets no cookies, runs no advertising, requires no
				account. Nothing here follows you to any other site.
			</p>

			<h2 class="font-semibold text-gray-900">Information Collected</h2>
			<p>
				This site collects limited network information only, to wit: each page view records the page
				requested, the network the request came from (autonomous system number and organization),
				and whatever geographic information Cloudflare itself reports.
			</p>
			<p>
				Cloudflare Web Analytics also runs here. It is cookieless and reports page views and
				referrers in aggregate.
			</p>

			<h2 class="font-semibold text-gray-900">Not Collected</h2>
			<p>IP address, user agent, or anything other than listed above.</p>
		</div>
	</div>
</div>
