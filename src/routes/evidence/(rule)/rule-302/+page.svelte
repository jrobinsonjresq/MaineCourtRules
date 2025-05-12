<script>
	import Seo from '$lib/components/SEO.svelte';
	import { fade } from 'svelte/transition';

	const title = 'RULE 302. PRESUMPTION OF LEGITIMACY';
</script>

<Seo {title} />

<div id="content-main" in:fade>
	<h1 class="title">{title}</h1>
	<div class="body">
		<p>
			A child conceived by or born to a woman while she is lawfully married is presumed to be the
			child of the woman and her spouse unless the contrary is established by proof beyond a
			reasonable doubt.
		</p>
	</div>
</div>
