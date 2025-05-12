<script>
	import Seo from '$lib/components/SEO.svelte';
	import { fade } from 'svelte/transition';

	const title = 'RULE 1002. REQUIREMENT OF THE ORIGINAL';
</script>

<Seo {title} />

<div id="content-main" in:fade>
	<h1 class="title">{title}</h1>
	<div class="body">
		<p>
			An original writing, recording, or photograph is required in order to prove its content unless
			these rules or a statute provides otherwise.
		</p>
	</div>
</div>
