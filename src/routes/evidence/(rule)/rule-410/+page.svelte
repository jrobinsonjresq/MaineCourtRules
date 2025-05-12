<script>
	import Seo from '$lib/components/SEO.svelte';
	import { fade } from 'svelte/transition';

	const title = 'RULE 410. PLEAS, PLEA DISCUSSIONS, AND RELATED STATEMENTS';
</script>

<Seo {title} />

<div id="content-main" in:fade>
	<h1 class="title">{title}</h1>
	<div class="body">
		<p>
			In a civil or criminal case, evidence of the following is not admissible against the person
			who made the plea or participated in the plea discussions:
		</p>

		<p>(a) A guilty plea that was later withdrawn;</p>

		<p>(b) A nolo contendere plea;</p>

		<p>
			(c) A statement made in connection with a guilty or nolo contendere plea or during a
			proceeding on either of those pleas under Maine Rule of Criminal Procedure 11 or a comparable
			Federal or state procedure; or
		</p>

		<p>(d) An offer to plead guilty or nolo contendere.</p>
	</div>
</div>
