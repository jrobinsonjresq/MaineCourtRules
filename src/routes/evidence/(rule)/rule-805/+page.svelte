<script>
	import Seo from '$lib/components/SEO.svelte';
	import { fade } from 'svelte/transition';

	const title = 'RULE 805. HEARSAY WITHIN HEARSAY';
</script>

<Seo {title} />

<div id="content-main" in:fade>
	<h1 class="title">{title}</h1>
	<div class="body">
		<p>
			Hearsay within hearsay is not excluded by the rule against hearsay if each part of the
			combined statements conforms with an exception to the rule.
		</p>
	</div>
</div>
