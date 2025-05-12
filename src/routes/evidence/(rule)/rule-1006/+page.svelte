<script>
	import Seo from '$lib/components/SEO.svelte';
	import { fade } from 'svelte/transition';

	const title = 'RULE 1006. SUMMARIES TO PROVE CONTENT';
</script>

<Seo {title} />

<div id="content-main" in:fade>
	<h1 class="title">{title}</h1>
	<div class="body">
		<p>
			The proponent may use a summary, chart, or calculation to prove the content of voluminous
			writings, recordings, or photographs that cannot be conveniently examined in court. The
			proponent must make the originals available for examination or copying, or both, by other
			parties at a reasonable time and place. And the court may order the proponent to produce them
			in court.
		</p>
	</div>
</div>
