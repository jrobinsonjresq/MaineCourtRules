<script lang="ts">
	import { page } from '$app/state';
	import { fade } from 'svelte/transition';
	import type { Snippet } from 'svelte';
	import type { PROCEDURE_TYPE } from '../../types';
	import TableOfContents from './TableOfContents.svelte';
	import MobileTableOfContents from './MobileTableOfContents.svelte';
	import ContentFontSettings from './ContentFontSettings.svelte';

	type Props = {
		title: string;
		slug: string;
		data: PROCEDURE_TYPE[];
		children: Snippet;
	};

	const { title, slug, data, children }: Props = $props();

	const currentSlug = $derived(page.url.pathname.replace(/\/$/, '').replace(`${slug}/`, ''));
	const currentRule = $derived(data.flatMap((x) => x.rules).find((r) => r.slug === currentSlug));
</script>

<div id="content">
	<div id="flying-table-of-contents" in:fade>
		<div>
			<TableOfContents {title} {slug} {data} customClassNoteRule="!hidden" />
		</div>
	</div>
	<div class="w-full">
		<div id="breadcrumb" in:fade>
			<a href="/">HOME</a> <span class="arrow">&raquo;</span>
			<a href={`${slug}/`}>{title}</a> <span class="arrow">&raquo;</span>
			<span data-pagefind-meta="title">{currentRule?.id}. {currentRule?.name}</span>
		</div>
		{@render children()}
	</div>
</div>
<MobileTableOfContents>
	<TableOfContents {title} {slug} {data} customClassNoteRule="!hidden" />
</MobileTableOfContents>
<ContentFontSettings />
