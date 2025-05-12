<script>
	import Seo from '$lib/components/SEO.svelte';
	import { fade } from 'svelte/transition';

	const title = 'RULE 601. COMPETENCY TO TESTIFY IN GENERAL';
</script>

<Seo {title} />

<div id="content-main" in:fade>
	<h1 class="title">{title}</h1>
	<div class="body">
		<p>(a) Every person is competent to be a witness unless these rules provide otherwise.</p>

		<p>(b) A person may not be a witness if the court finds that:</p>

		<p>
			&emsp;(1) The person cannot communicate about the matter so that the judge and jury can
			understand, either directly or through an interpreter;
		</p>

		<p>&emsp;(2) The person cannot understand the duty, as a witness, to tell the truth;</p>

		<p>&emsp;(3) The person had no reasonable ability to perceive the matter; or</p>

		<p>&emsp;(4) The person has no reasonable ability to remember the matter.</p>
	</div>
</div>
