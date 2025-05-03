<script>
	import { fade } from 'svelte/transition';
	import Seo from '$lib/components/SEO.svelte';
	import TableOfContents from '$lib/components/TableOfContents.svelte';
	import { DATA_EVIDENCE } from './data';
</script>

<Seo title="EVIDENCE" />

<div id="content-structure" in:fade>
	<div>
		<TableOfContents
			title="EVIDENCE"
			slug="/evidence"
			data={DATA_EVIDENCE}
			customClassTableOfContentsRules="!-ml-24 min-[512px]:!-ml-28"
		>
			{#snippet description()}
				<p class="note">
					Last reviewed and edited June 29, 2018
					<br />
					Includes amendment effective August 1, 2018
				</p>
			{/snippet}
		</TableOfContents>
	</div>
</div>
