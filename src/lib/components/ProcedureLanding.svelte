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
		/**
		 * Optional. Explains where the `reviewedNote` dates come from, for a rule set
		 * whose note is not a reproduction of a State cover page. Only Evidence needs
		 * this: the State has not reissued its combined Evidence text since 2018, so
		 * that note is written from the amendment orders instead.
		 */
		sourceNote?: string;
	};

	const { title, slug, data, reviewedNote, sourceNote }: Props = $props();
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
				{#if sourceNote}
					<p class="source-note">{sourceNote}</p>
				{/if}
			{/snippet}
		</TableOfContents>
	</div>
</div>
