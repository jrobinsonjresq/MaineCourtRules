<script>
	import Seo from '$lib/components/SEO.svelte';
	import { fade } from 'svelte/transition';

	const title = 'RULE 401. TEST FOR RELEVANT EVIDENCE';
</script>

<Seo {title} />

<div id="content-main" in:fade>
	<h1 class="title">{title}</h1>
	<div class="body">
		<p>Evidence is relevant if:</p>

		<p>
			(a) It has any tendency to make a fact more or less probable than it would be without the
			evidence; and
		</p>

		<p>(b) The fact is of consequence in determining the action.</p>
	</div>
</div>
