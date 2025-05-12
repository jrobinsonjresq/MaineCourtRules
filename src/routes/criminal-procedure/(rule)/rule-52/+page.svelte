<script>
	import Seo from '$lib/components/SEO.svelte';
	import { fade } from 'svelte/transition';

	const title = 'RULE 52. HARMLESS ERROR AND OBVIOUS ERROR';
</script>

<Seo {title} />

<div id="content-main" in:fade>
	<h1 class="title">{title}</h1>
	<div class="body">
		<p>
			&emsp;(a) Harmless Error. Any error, defect, irregularity, or variance that does not affect
			substantial rights shall be disregarded.
		</p>

		<p>
			&emsp;(b) Obvious Error. Obvious errors or defects affecting substantial rights may be noticed
			although they were not brought to the attention of the court.
		</p>
	</div>
</div>
