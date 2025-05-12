<script>
	import Seo from '$lib/components/SEO.svelte';
	import { fade } from 'svelte/transition';

	const title = 'RULE 87. DISCOVERY';
</script>

<Seo {title} />

<div id="content-main" in:fade>
	<h1 class="title">{title}</h1>
	<div class="body">
		<p>
			&emsp; Upon written request petitioner is entitled to receive copies of the Governor’s
			warrant, the demand for extradition, and all documents in support thereof. A party is not
			otherwise entitled to discovery except upon motion and a showing of good cause why such
			discovery should be allowed.
		</p>
	</div>
</div>
