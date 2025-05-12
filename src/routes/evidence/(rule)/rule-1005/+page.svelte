<script>
	import Seo from '$lib/components/SEO.svelte';
	import { fade } from 'svelte/transition';

	const title = 'RULE 1005. COPIES OF PUBLIC RECORDS TO PROVE CONTENT';
</script>

<Seo {title} />

<div id="content-main" in:fade>
	<h1 class="title">{title}</h1>
	<div class="body">
		<p>
			The proponent may use a copy to prove the content of an official record—or of a document that
			was recorded or filed in a public office as authorized by law— if these conditions are met:
			the record or document is otherwise admissible; and the copy is certified as correct in
			accordance with Rule 902(4) or is testified to be correct by a witness who has compared it
			with the original. If no such copy can be obtained by reasonable diligence, then the proponent
			may use other evidence to prove the content.
		</p>
	</div>
</div>
