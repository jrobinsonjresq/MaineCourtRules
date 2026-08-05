<script lang="ts">
	import Seo from '$lib/components/SEO.svelte';
	import { fade } from 'svelte/transition';
	import { CHANGELOG } from '$lib/changelog';

	function formatDate(iso: string) {
		return new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', {
			year: 'numeric',
			month: 'long',
			day: 'numeric'
		});
	}
</script>

<Seo
	title="Changelog — Maine Court Rules"
	description="A record of content corrections made to this site's republication of the Maine Court Rules."
/>

<div id="content-structure" in:fade>
	<div id="content-main">
		<h1 class="title">CHANGELOG</h1>
		<div class="body">
			<p>
				A record of content corrections made on this site, checked against the Maine Judicial
				Branch’s official publications.
			</p>
			{#each CHANGELOG as entry (entry.date)}
				<div>
					<h2 class="font-semibold text-gray-900">{formatDate(entry.date)}</h2>
					<p>{entry.summary}</p>
					{#if entry.details}
						<ul class="list-disc pl-5 space-y-1 mt-2">
							{#each entry.details as detail (detail)}
								<li>{detail}</li>
							{/each}
						</ul>
					{/if}
				</div>
			{/each}
		</div>
	</div>
</div>
