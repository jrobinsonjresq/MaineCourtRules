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
				This site sets no cookies, runs no advertising, and has no accounts to sign into. Nothing
				here follows you to any other site.
			</p>

			<h2 class="font-semibold text-gray-900">What I collect</h2>
			<p>
				Two things, both aggregate. Cloudflare Web Analytics counts page views and referrers — it is
				cookieless and collects nothing personal. And each page view records the network the request
				came from: its autonomous system number, the organization that registers that number, and
				the country, region, and city that Cloudflare reports.
			</p>
			<p>
				That second one is there for a single reason — I want to know whether this republication is
				useful, and to whom. A network name tells me a request came from a law school, a state
				agency, or a courthouse. It does not tell me who you are.
			</p>

			<h2 class="font-semibold text-gray-900">What I don't collect</h2>
			<p>
				I don't store your IP address. I don't store your browser's user agent or build any
				fingerprint from it. I don't sell, share, or hand off any of this, and there is no
				third-party advertising or tracking script anywhere on the site. The network records are
				aggregate counts — they can't be traced back to an individual reader, and I've built them so
				they can't be.
			</p>

			<h2 class="font-semibold text-gray-900">Email</h2>
			<p>
				If you write to <a href="mailto:courtrules@jrobinsonesq.com" class="link text-gray-700"
					>courtrules@jrobinsonesq.com</a
				>, I keep the message as ordinary correspondence. I won't add you to a list.
			</p>
			<p>
				One caution, since I'm a lawyer and this is my site: emailing me does not create an
				attorney–client relationship, and email isn't a secure channel. Please don't send anything
				confidential or time-sensitive about your own matter.
			</p>

			<h2 class="font-semibold text-gray-900">Changes</h2>
			<p>
				If what I collect changes, I'll update this page and note it in the
				<a href="/changelog/" class="link text-gray-700">changelog</a>. Questions about any of it
				are welcome at the address above.
			</p>
		</div>
	</div>
</div>
