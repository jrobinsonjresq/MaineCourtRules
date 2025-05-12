<script>
	import Seo from '$lib/components/SEO.svelte';
	import { fade } from 'svelte/transition';

	const title = 'RULE 501. PRIVILEGES RECOGNIZED ONLY AS PROVIDED BY LAW';
</script>

<Seo {title} />

<div id="content-main" in:fade>
	<h1 class="title">{title}</h1>
	<div class="body">
		<p>
			Unless an applicable state or federal constitution, statute, or rule provides otherwise, no
			person has a privilege to:
		</p>

		<p>(a) Refuse to be a witness;</p>

		<p>(b) Refuse to disclose any matter; 20</p>

		<p>(c) Refuse to produce an object or writing; or</p>

		<p>
			(d) Prevent another from testifying as a witness, from disclosing any matter, or from
			producing an object or writing.
		</p>
	</div>
</div>
