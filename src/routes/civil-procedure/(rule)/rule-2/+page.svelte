<script>
	import Seo from '$lib/components/SEO.svelte';
	import { fade } from 'svelte/transition';

	const title = 'RULE 2. ONE FORM OF ACTION';
</script>

<Seo {title} />

<div id="content-main" in:fade>
	<h1 class="title">{title}</h1>
	<div class="body">
		<p>&emsp;There shall be one form of action to be known as “civil action.”</p>
	</div>
</div>
