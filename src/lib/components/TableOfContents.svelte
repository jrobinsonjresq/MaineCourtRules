<script lang="ts">
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import { untrack, type Snippet } from 'svelte';
	import type { PROCEDURE_TYPE } from '../../types';

	type Props = {
		title: string;
		slug: string;
		data: PROCEDURE_TYPE[];
		customClassTableOfContentsRules?: string;
		customClassDescriptionRule?: string;
		customClassNoteRule?: string;
		description?: Snippet;
	};

	const {
		title,
		slug,
		data,
		customClassTableOfContentsRules,
		customClassDescriptionRule,
		customClassNoteRule,
		description
	}: Props = $props();

	$effect(() => {
		page.url.pathname;
		untrack(() => {
			document
				.querySelector('.active-tr')
				?.scrollIntoView({ behavior: 'instant', block: 'nearest' });
		});
	});
</script>

<a href={slug}>
	<h1 class="toc-title">{title}</h1>
</a>
{@render description?.()}
<table class="table-of-contents">
	<tbody>
		{#each data as c}
			<tr>
				<td class="">
					<div>
						<table class="table-of-contents-chapter">
							<tbody>
								<tr>
									<td class="whitespace-nowrap">{c.id}.&nbsp;</td><td>{c.name}</td>
								</tr>
							</tbody>
						</table>
						<!-- <p>
							{c.id}. {c.name}
						</p> -->
						{#if c.rules && c.rules.length > 0}
							<table class="table-of-contents-rules ml-5 {customClassTableOfContentsRules}">
								<tbody>
									{#each c.rules as rule}
										{@const rslug = `${slug}/${rule.slug}`}
										{@const isActive = rslug === page.url.pathname.replace(/\/$/, '')}
										<tr
											onclick={() => (rule.isNotLink ? null : goto(rslug))}
											class={[
												{ '!font-bold !text-black active-tr': isActive },
												{ 'is-not-link': rule.isNotLink }
											]}
										>
											<td class="">
												<div class={isActive ? '-ml-3.5' : ''}>
													<table>
														<tbody>
															<tr
																class={[
																	{ '!font-bold !text-black': isActive },
																	{ 'is-not-link': rule.isNotLink }
																]}
															>
																<td class="whitespace-nowrap">
																	{isActive ? '➤ ' : ''}{rule.id}.&nbsp;
																</td>
																<td>
																	<p>
																		{rule.name}
																	</p>
																	{#if rule.note}
																		<p
																			class="whitespace-pre-line text-black/70 text-sm {customClassNoteRule}"
																		>
																			{rule.note}
																		</p>
																	{/if}
																</td>
															</tr>
														</tbody>
													</table>
												</div>
												<!-- {#if rule.description}
													<p
														class="whitespace-pre-line text-black/70 text-sm ml-4 {customClassDescriptionRule}"
													>
														{rule.description}
													</p>
												{/if} -->
											</td>
										</tr>
									{/each}
								</tbody>
							</table>
						{/if}
					</div>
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
	.table-of-contents-chapter td {
		@apply !pb-0;
	}
	.table-of-contents-rules {
		@apply mt-1;
	}
	.table-of-contents-rules td {
		@apply pb-0.5;
	}
	.table-of-contents-rules tr {
		@apply text-blue-600 cursor-pointer;
	}
	.table-of-contents-rules tr:hover {
		@apply underline;
	}
	.is-not-link {
		@apply !text-black !cursor-default;
	}
	.is-not-link:hover {
		@apply !no-underline;
	}
</style>
