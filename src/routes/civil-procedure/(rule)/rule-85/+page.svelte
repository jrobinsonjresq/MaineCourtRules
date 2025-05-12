<script>
	import Seo from '$lib/components/SEO.svelte';
	import { fade } from 'svelte/transition';

	const title = 'RULE 85. TITLE';
</script>

<Seo {title} />

<div id="content-main" in:fade>
	<h1 class="title">{title}</h1>
	<div class="body">
		<p>&emsp; These rules may be known and cited as the Maine Rules of Civil Procedure.</p>
	</div>
</div>
