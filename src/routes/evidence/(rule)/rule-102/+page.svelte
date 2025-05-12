<script>
	import Seo from '$lib/components/SEO.svelte';
	import { fade } from 'svelte/transition';

	const title = 'RULE 102. PURPOSE';
</script>

<Seo {title} />

<div id="content-main" in:fade>
	<h1 class="title">{title}</h1>
	<div class="body">
		<p>
			These rules should be construed so as to administer every proceeding fairly, eliminate
			unjustifiable expense and delay, and promote the development of evidence law, to the end of
			ascertaining the truth and securing a just determination.
		</p>
	</div>
</div>
