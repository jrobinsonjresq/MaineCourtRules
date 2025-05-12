<script lang="ts">
	import { page } from '$app/state';
	import { fade } from 'svelte/transition';
	import TableOfContents from '../../../lib/components/TableOfContents.svelte';
	import { untrack } from 'svelte';
	import { DATA_EVIDENCE } from '../data';
	import type { LayoutProps } from './$types';
	import MobileTableOfContents from '$lib/components/MobileTableOfContents.svelte';
	import ContentFontSettings from '$lib/components/ContentFontSettings.svelte';

	const { children }: LayoutProps = $props();

	const slug = $derived(page.url.pathname.replace(/\/$/, '').replace(/\/evidence\//, ''));
	const currentRule = $derived(DATA_EVIDENCE.flatMap((x) => x.rules).find((r) => r.slug === slug));
</script>

<div id="content">
	<div id="flying-table-of-contents" in:fade>
		<div>
			<TableOfContents
				title="EVIDENCE"
				slug="/evidence"
				data={DATA_EVIDENCE}
				customClassDescriptionRule="!hidden"
				customClassNoteRule="!hidden"
			/>
		</div>
	</div>
	<div class="w-full">
		<div id="breadcrumb" in:fade>
			<a href="/">HOME</a> <span class="arrow">&raquo;</span>
			<a href="/evidence">EVIDENCE</a> <span class="arrow">&raquo;</span>
			<span>{currentRule?.id}. {currentRule?.name}</span>
		</div>
		{@render children()}
	</div>
</div>
<MobileTableOfContents>
	<TableOfContents
		title="EVIDENCE"
		slug="/evidence"
		data={DATA_EVIDENCE}
		customClassDescriptionRule="!hidden"
		customClassNoteRule="!hidden"
	/>
</MobileTableOfContents>
<ContentFontSettings />
