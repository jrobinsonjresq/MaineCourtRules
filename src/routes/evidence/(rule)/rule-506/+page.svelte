<script>
	import Seo from '$lib/components/SEO.svelte';
	import { fade } from 'svelte/transition';

	const title = 'RULE 506. POLITICAL VOTE';
</script>

<Seo {title} />

<div id="content-main" in:fade>
	<h1 class="title">{title}</h1>
	<div class="body">
		<p>
			(a) General rule. Every person has a privilege to refuse to disclose his or her own vote at a
			political election conducted by secret ballot.
		</p>

		<p>(b) Exceptions. The privilege does not apply if the court:</p>

		<p>&emsp;(1) Finds that the vote was cast illegally; or</p>

		<p>
			&emsp;(2) Determines that the disclosure should be compelled pursuant to state election laws.
		</p>
	</div>
</div>
