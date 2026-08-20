<script lang="ts">
	import { navigating } from '$app/state';
	import { untrack } from 'svelte';
	import '../settings.css';
	import '../app.css';
	import type { LayoutProps } from './$types';
	import { fade } from 'svelte/transition';
	import LoadingIcon from '$lib/components/icon/LoadingIcon.svelte';
	import Search from '$lib/components/Search.svelte';
	import { CHANGELOG } from '$lib/changelog';

	const { children }: LayoutProps = $props();
	const latestChangelogDate = new Date(`${CHANGELOG[0].date}T00:00:00`).toLocaleDateString(
		'en-US',
		{
			year: 'numeric',
			month: 'short',
			day: 'numeric'
		}
	);

	let intvalLoad: ReturnType<typeof setInterval>;
	$effect(() => {
		intvalLoad = setInterval(() => {
			if (document.readyState === 'complete') {
				clearInterval(intvalLoad);
				(document.querySelector('#main') as HTMLDivElement).style.visibility = '';
				setTimeout(() => {
					document.querySelector('#loading-page')?.remove();
				}, 150);
			}
		}, 400);
	});

	let pageNavigating = $state(false);
	$effect(() => {
		let tm: ReturnType<typeof setTimeout>;
		navigating.complete;
		untrack(() => {
			if (navigating.complete === null) {
				clearTimeout(tm);
				if (pageNavigating) {
					tm = setTimeout(() => {
						pageNavigating = false;
					}, 700);
				} else {
					pageNavigating = false;
				}
			}
			tm = setTimeout(() => {
				if (navigating.complete !== null) {
					pageNavigating = true;
				}
			}, 400);
		});
	});
</script>

{#if pageNavigating}
	<div
		class="flex items-center justify-center fixed top-0 left-0 right-0 bottom-0 h-[100dvh] bg-white/50 backdrop-blur-[1px] p-4 cursor-wait z-[9999]"
		in:fade|global={{ duration: 200, delay: 100 }}
		out:fade|global={{ duration: 200 }}
	>
		<LoadingIcon class="size-10 sm:size-12" />
	</div>
{/if}
<div id="app">
	<header id="header" data-pagefind-ignore>
		<div>
			<a href="/">
				<h1 class="title">MAINE COURT RULES</h1>
			</a>
			<p class="tagline">
				An unofficial republication maintained by <a
					href="https://jrobinsonesq.com/"
					class="link"
					target="_blank">John Robinson</a
				>
			</p>
		</div>
	</header>

	<Search />

	<main data-pagefind-body>
		{@render children()}
	</main>

	<footer id="footer" data-pagefind-ignore>
		<div class="w-[160px] h-px my-5 bg-gray-200 mx-auto"></div>
		<div class="disclaimer">
			<p class="text-balance max-w-lg mx-auto">
				This site is not affiliated with the State of Maine Judicial Branch.
			</p>
			<div class="w-[160px] h-px my-5 bg-gray-200 mx-auto"></div>
			<p>
				While reasonable care was used in transcribing these rules from PDF to web, errors may
				exist.
				<br />
				Users are advised to consider verifying rule language using the
				<a
					href="https://www.courts.maine.gov/rules/index.html#procedural"
					style="text-decoration:underline;"
				>
					official publications</a
				>.
			</p>
		</div>
		<div class="w-[160px] h-px my-4 bg-gray-200 mx-auto"></div>
		<div class="disclaimer">
			<p class="text-balance max-w-lg mx-auto">
				Direct comments to
				<a href="mailto:courtrules@jrobinsonesq.com" class="link text-gray-700"
					>courtrules@jrobinsonesq.com
				</a>
			</p>
			<p class="text-balance max-w-lg mx-auto mt-2 text-xs font-sans">
				<a href="/changelog/" class="link text-gray-700"
					>Content changelog (last updated {latestChangelogDate})</a
				>
			</p>
			<p class="text-balance max-w-lg mx-auto mt-2 text-xs font-sans">
				<a href="/privacy/" class="link text-gray-700">Privacy</a>
			</p>
		</div>
		<br />
	</footer>
</div>
