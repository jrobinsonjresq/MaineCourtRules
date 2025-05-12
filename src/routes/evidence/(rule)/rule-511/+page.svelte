<script>
	import Seo from '$lib/components/SEO.svelte';
	import { fade } from 'svelte/transition';

	const title =
		'RULE 511. PRIVILEGED MATTER DISCLOSED UNDER COMPULSION OR WITHOUT OPPORTUNITY TO CLAIM THE PRIVILEGE';
</script>

<Seo {title} />

<div id="content-main" in:fade>
	<h1 class="title">{title}</h1>
	<div class="body">
		<p>A privilege is not waived by a disclosure that was:</p>

		<p>(a) Compelled erroneously; or</p>

		<p>(b) Made without opportunity to claim the privilege.</p>
	</div>
</div>
