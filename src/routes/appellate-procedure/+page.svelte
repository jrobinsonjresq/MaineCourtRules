<script>
	import { fade } from 'svelte/transition';
	import Seo from '$lib/components/SEO.svelte';
	import TableOfContents from '$lib/components/TableOfContents.svelte';
	import { DATA_APPELLATE_PROCEDURE } from './data';
</script>

<Seo title="APPELLATE PROCEDURE" />

<div id="content-structure" in:fade>
	<div>
		<TableOfContents
			title="APPELLATE PROCEDURE"
			slug="/appellate-procedure"
			data={DATA_APPELLATE_PROCEDURE}
		>
			{#snippet description()}
				<p class="note">
					Last reviewed and edited September 30, 2024
					<br />
					Includes amendments effective November 1, 2024
				</p>
			{/snippet}
		</TableOfContents>
	</div>
</div>
