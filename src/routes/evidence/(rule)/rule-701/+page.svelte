<script>
	import Seo from '$lib/components/SEO.svelte';
	import { fade } from 'svelte/transition';

	const title = 'RULE 701. OPINION TESTIMONY BY LAY WITNESSES';
</script>

<Seo {title} />

<div id="content-main" in:fade>
	<h1 class="title">{title}</h1>
	<div class="body">
		<p>
			If a witness is not testifying as an expert, opinion testimony is limited to opinions that
			are:
		</p>

		<p>(a) Rationally based on the witness’s perception; and</p>

		<p>
			(b) Helpful to clearly understanding the witness’s testimony or to determining a fact in
			issue.
		</p>
	</div>
</div>
