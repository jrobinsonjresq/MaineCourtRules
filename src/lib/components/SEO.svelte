<script lang="ts">
	import { page } from '$app/state';

	type Props = {
		title?: string;
		description?: string;
		image?: string;
		siteName?: string;
		author?: string;
	};
	const {
		title = 'Maine Court Rules',
		description = 'A republication of the Maine Court Rules in digital format (Civil Procedure, Appellate Procedure, Criminal Procedure, and Evidence)',
		image,
		siteName = 'Maine Court Rules (.org)',
		author = 'J. Robinson'
	}: Props = $props();

	const siteUrl = 'https://mainecourtrules.org';
	const canonicalUrl = $derived(`${siteUrl}${page.url.pathname}`);
</script>

<svelte:head>
	<title>{title}</title>
	<link rel="canonical" href={canonicalUrl} />
	{#if description}
		<meta name="description" content={description} />
		<meta property="og:description" content={description} />
		<meta name="twitter:description" content={description} />
	{/if}
	{#if image}
		<meta property="og:image" content={image} />
		<meta name="twitter:image" content={image} />
	{/if}
	<meta property="og:type" content="article" />
	<meta property="og:title" content={title} />
	<meta property="og:url" content={canonicalUrl} />
	<!--meta name="twitter:card" content="summary_large_image" /-->
	<meta name="twitter:title" content={title} />
	{#if author}
		<meta name="twitter:creator" content={author} />
	{/if}
	{#if siteName}
		<meta property="og:site_name" content={siteName} />
	{/if}
</svelte:head>
