<script lang="ts">
	import { fade } from 'svelte/transition';
	import type { PROCEDURE_TYPE } from '../../types';
	import Seo from './SEO.svelte';
	import TableOfContents from './TableOfContents.svelte';

	type Props = {
		title: string;
		slug: string;
		data: PROCEDURE_TYPE[];
		reviewedNote: string[];
	};

	const { title, slug, data, reviewedNote }: Props = $props();
</script>

<Seo {title} description={`A digital republication of the ${title}`} />

<div id="content-structure" in:fade>
	<div>
		<TableOfContents {title} {slug} {data} isPageTitle>
			{#snippet description()}
				<p class="note">
					{#each reviewedNote as line, i (line)}
						{line}{#if i < reviewedNote.length - 1}<br />{/if}
					{/each}
				</p>
			{/snippet}
		</TableOfContents>
	</div>
</div>
