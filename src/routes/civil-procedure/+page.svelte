<script>
	import { fade } from 'svelte/transition';
	import Seo from '$lib/components/SEO.svelte';
	import TableOfContents from '$lib/components/TableOfContents.svelte';
	import { DATA_CIVIL_PROCEDURE } from './data';
</script>

<Seo title="MAINE RULES OF CIVIL PROCEDURE" />

<div id="content-structure" in:fade>
	<div>
		<TableOfContents title="MAINE RULES OF CIVIL PROCEDURE" slug="/civil-procedure" data={DATA_CIVIL_PROCEDURE}>
			{#snippet description()}
				<p class="note">
					Last reviewed and edited September 24, 2024
					<br />
					Includes amendments effective September 23, 2024
				</p>
			{/snippet}
		</TableOfContents>
	</div>
</div>
