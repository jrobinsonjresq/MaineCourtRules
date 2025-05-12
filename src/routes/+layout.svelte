<script lang="ts">
	import { navigating } from '$app/state';
	import { untrack } from 'svelte';
	import '../settings.css';
	import '../app.css';
	import type { LayoutProps } from './$types';
	import { fade } from 'svelte/transition';
	import LoadingIcon from '$lib/components/icon/LoadingIcon.svelte';

	const { children }: LayoutProps = $props();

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
	<header id="header">
		<div>
			<a href="/">
				<h1 class="title">Maine Court Rules</h1>
			</a>
			<p class="tagline">
				An unofficial republication maintained by <a
					href="https://jrobinsonesq.com/"
					class="link"
					target="_blank">John Robinson Jr.</a
				>
			</p>
		</div>
	</header>

	{@render children()}

	<footer id="footer">
		<div class="w-[160px] h-px my-5 bg-gray-200 mx-auto"></div>
		<div class="disclaimer">
			<p class="text-balance max-w-lg mx-auto">
				This site is not affiliated with the State of Maine Judicial Branch. 
				<br>
			</p>
			<div class="w-[80px] h-px my-5 bg-gray-200 mx-auto"></div>	
			<p>	
				<b>
					** THIS SITE IS CURRENTLY UNDER CONSTRUCTION **
				</b>
			</p>
		<div class="w-[80px] h-px my-5 bg-gray-200 mx-auto"></div>
			<p>
				While reasonable care was used in transcribing these rules from PDF to web, errors may and probably do exist.
				<br> 
				Users are advised to consider verifying rule language using the 
				<a href="https://www.courts.maine.gov/rules/index.html#procedural" style="text-decoration:underline;"> official publication</a>.
			</p>
		</div>
		<div class="w-[160px] h-px my-4 bg-gray-200 mx-auto"></div>
			<p class="mt-3">
				Direct corrections or comments to 
				<a href="mailto:courtrules@jrobinsonesq.com" class="link text-gray-700">courtrules@jrobinsonesq.com
				</a>
			</p>
		<div class="flex flex-col items-center pt-4">
			<a href="https://jrobinsonesq.com">
				<img src="/JREsq-stamp.png" alt="J. Robinson Esq. PLLC" class="h-auto w-[min(50%,40px)]" />
				<!-- <p class="font-semibold text-lg">J. Robinson Esq. PLLC</p> -->
			</a>
		</div>
		<br /><br />
	</footer>
</div>
