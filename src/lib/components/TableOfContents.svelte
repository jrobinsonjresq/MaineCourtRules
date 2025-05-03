<script lang="ts">
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import type { Snippet } from 'svelte';
	import type { PROCEDURE_TYPE } from '../../types';

	type Props = {
		title: string;
		slug: string;
		data: PROCEDURE_TYPE[];
		customClassTableOfContentsRules?: string;
		description?: Snippet;
	};

	const { title, slug, data, customClassTableOfContentsRules, description }: Props = $props();
</script>

<a href={slug}>
	<h1 class="toc-title">{title}</h1>
</a>
{@render description?.()}
<table class="table-of-contents">
	<tbody>
		{#each data as c}
			<tr>
				<td class="whitespace-nowrap">
					{c.id}.&emsp;
				</td>
				<td>
					<p>{c.name}</p>
					{#if c.rules && c.rules.length > 0}
						<table
							class="table-of-contents-rules -ml-3 min-[512px]:-ml-3.5 {customClassTableOfContentsRules}"
						>
							<tbody>
								{#each c.rules as rule}
									{@const rslug = `${slug}/${rule.slug}`}
									{@const isActive = rslug === page.url.pathname.replace(/\/$/, '')}
									<tr onclick={() => goto(rslug)} class={[{ '!font-bold !text-black': isActive }]}>
										<td class="whitespace-nowrap">
											<p class={isActive ? '-ml-3.5' : ''}>
												&emsp;{isActive ? '➤ ' : ''}{rule.id}.&emsp;
											</p>
										</td>
										<td>{rule.name}</td>
									</tr>
								{/each}
							</tbody>
						</table>
					{/if}
				</td>
			</tr>
		{/each}
	</tbody>
</table>

<style lang="postcss">
	@reference "tailwindcss";
	.toc-title {
		@apply m-0 mb-3 text-2xl min-[512px]:text-3xl font-bold;
	}
	.table-of-contents tr > * {
		@apply pb-2 align-baseline;
	}
	.table-of-contents-rules {
		@apply mt-1;
	}
	.table-of-contents-rules td {
		@apply pb-1;
	}
	.table-of-contents-rules tr {
		@apply text-blue-600 cursor-pointer;
	}
	.table-of-contents-rules tr:hover {
		@apply underline;
	}
</style>
