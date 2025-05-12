<script>
	import Seo from '$lib/components/SEO.svelte';
	import { fade } from 'svelte/transition';

	const title = 'RULE 123. APPEALS TO THE LAW COURT';
</script>

<Seo {title} />

<div id="content-main" in:fade>
	<h1 class="title">{title}</h1>
	<div class="body">
		<p>
			&emsp; Appeals to the Law Court from orders and judgments entered in accordance with this
			chapter, in which there is a right of appeal to the Law Court, shall be governed by the Maine
			Rules of Appellate Procedure.
		</p>
		<p>&emsp; Parties may waive their right to appeal on a court approved form.</p>
	</div>
</div>
