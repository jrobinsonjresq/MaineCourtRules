<script>
	import Seo from '$lib/components/SEO.svelte';
	import { fade } from 'svelte/transition';

	const title = 'RULE 1001. DEFINITIONS THAT APPLY TO THIS ARTICLE';
</script>

<Seo {title} />

<div id="content-main" in:fade>
	<h1 class="title">{title}</h1>
	<div class="body">
		<p>In this article:</p>

		<p>
			(a) A ‘‘writing’’ consists of letters, words, numbers, or their equivalent set down in any
			form.
		</p>

		<p>
			(b) A ‘‘recording’’ consists of letters, words, sounds, numbers, or their equivalent recorded
			in any manner.
		</p>

		<p>(c) A ‘‘photograph’’ means a photographic image or its equivalent stored in any form. 59</p>

		<p>
			(d) An ‘‘original’’ of a writing or recording means the writing or recording itself or any
			counterpart intended to have the same effect by the person who executed or issued it. For
			electronically stored information, ‘‘original’’ means any printout—or other output readable by
			sight—if it accurately reflects the information. An ‘‘original’’ of a photograph includes the
			negative or a print from it.
		</p>
	</div>
</div>
