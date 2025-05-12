<script>
	import Seo from '$lib/components/SEO.svelte';
	import { fade } from 'svelte/transition';

	const title = 'RULE 1007. TESTIMONY OR STATEMENT OF A PARTY TO PROVE CONTENT';
</script>

<Seo {title} />

<div id="content-main" in:fade>
	<h1 class="title">{title}</h1>
	<div class="body">
		<p>
			The proponent may prove the content of a writing, recording, or photograph by the testimony,
			deposition, or written statement of the party against whom the evidence is offered. The
			proponent need not account for the original.
		</p>
	</div>
</div>
