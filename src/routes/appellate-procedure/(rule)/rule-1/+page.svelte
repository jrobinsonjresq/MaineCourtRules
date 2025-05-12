<script>
	import Seo from '$lib/components/SEO.svelte';
	import { fade } from 'svelte/transition';

	const title = 'RULE 1. SCOPE OF RULES';
</script>

<Seo {title} />

<div id="content-main" in:fade>
	<h1 class="title">{title}</h1>
	<div class="body">
		<p>
			&emsp;These Rules govern the procedure for review of any judgment, order, or ruling by a
			Unified Criminal Docket, the District Court, the Superior Court, the Business and Consumer
			Docket, the Probate Courts, a single justice of the Supreme Judicial Court, or consideration
			of a question certified by the federal courts, which is by law reviewable by the Law Court.
			They shall be construed to secure the just, speedy, and inexpensive determination of every
			appeal.
		</p>

		<p>
			&emsp;The restyled Maine Rules of Appellate Procedure shall apply to all appeals in which the
			notice of appeal is filed on or after September 1, 2017.
		</p>
	</div>
</div>
