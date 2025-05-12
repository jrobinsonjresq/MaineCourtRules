<script>
	import Seo from '$lib/components/SEO.svelte';
	import { fade } from 'svelte/transition';

	const title =
		'RULE 403. EXCLUDING RELEVANT EVIDENCE FOR PREJUDICE, CONFUSION, WASTE OF TIME, OR OTHER REASONS';
</script>

<Seo {title} />

<div id="content-main" in:fade>
	<h1 class="title">{title}</h1>
	<div class="body">
		<p>
			The court may exclude relevant evidence if its probative value is substantially outweighed by
			a danger of one or more of the following: unfair prejudice, confusing the issues, misleading
			the jury, undue delay, wasting time, or needlessly presenting cumulative evidence.
		</p>
	</div>
</div>
