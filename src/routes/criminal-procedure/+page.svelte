<script>
	import { fade } from 'svelte/transition';
	import Seo from '$lib/components/SEO.svelte';
	import TableOfContents from '$lib/components/TableOfContents.svelte';
	import { DATA_CRIMINAL_PROCEDURE } from './data';
</script>

<Seo title="Maine Rules of Criminal Procedure" />

<div id="content-structure" in:fade>
	<div>
		<TableOfContents
			title="Maine Rules of Criminal Procedure"
			slug="/criminal-procedure"
			data={DATA_CRIMINAL_PROCEDURE}
		>
			{#snippet description()}
				<p class="note">
					Last reviewed and edited May 3, 2017
					<br />
					Including amendments effective April 4, 2017
				</p>
			{/snippet}
		</TableOfContents>
	</div>
</div>
