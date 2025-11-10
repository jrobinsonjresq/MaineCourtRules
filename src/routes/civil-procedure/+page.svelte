<script>
	import { fade } from 'svelte/transition';
	import Seo from '$lib/components/SEO.svelte';
	import TableOfContents from '$lib/components/TableOfContents.svelte';
	import { DATA_CIVIL_PROCEDURE } from './data';
</script>

<Seo title="Maine Rules of Civil Procedure" />

<head>
	<meta name='description' 
	content='A digital republication of the Maine Rules of Civil Procedure'>
</head>

<div id="content-structure" in:fade>
	<div>
		<TableOfContents 
		title="Maine Rules of Civil Procedure" 
		slug="/civil-procedure" 
		data={DATA_CIVIL_PROCEDURE}>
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
