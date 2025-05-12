<script>
	import Seo from '$lib/components/SEO.svelte';
	import { fade } from 'svelte/transition';

	const title = 'RULE 802. THE RULE AGAINST HEARSAY';
</script>

<Seo {title} />

<div id="content-main" in:fade>
	<h1 class="title">{title}</h1>
	<div class="body">
		<p>Hearsay is not admissible unless any of the following provides otherwise:</p>

		<p>&emsp;• A statute;</p>

		<p>&emsp;• These rules; or</p>

		<p>&emsp;• Other rules prescribed by the Maine Supreme Judicial Court.</p>
	</div>
</div>
