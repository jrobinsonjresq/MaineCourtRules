<script lang="ts">
	import { Dialog } from 'bits-ui';
	import TableOfContentIcon from './icon/TableOfContentIcon.svelte';
	import CloseIcon from './icon/CloseIcon.svelte';
	import { untrack, type Snippet } from 'svelte';
	import { page } from '$app/state';
	type Props = {
		children: Snippet;
	};
	const { children }: Props = $props();

	let showDialog = $state(false);

	$effect(() => {
		page.url.pathname;
		untrack(() => {
			if (showDialog) {
				showDialog = false;
			}
		});
	});
</script>

<Dialog.Root bind:open={showDialog}>
	<Dialog.Trigger
		class="fixed bottom-[12vh] p-1.5 sm:p-1 shadow-xl aspect-square right-4 md:hidden bg-black text-gray-100 cursor-pointer active:scale-95 hover:bg-gray-800 transition-all duration-200 z-20 animate-in slide-in-from-right-4 duration-700"
	>
		<TableOfContentIcon class="size-7 sm:size-8" />
	</Dialog.Trigger>
	<Dialog.Portal>
		<Dialog.Overlay class="fixed inset-0 z-50 bg-white/0" />
		<Dialog.Content
			class="bg-white shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 outline-hidden fixed bottom-[calc(12vh-8px)] right-4 z-50 w-[min(calc(100vw-32px),320px)] border border-gray-300 md:hidden"
		>
			<div
				id="mobile-table-of-contents"
				class="text-xsm max-h-[min(calc(100dvh-12vh-32px),400px)] overflow-y-auto px-2 py-2.5"
			>
				{@render children()}
			</div>
			<Dialog.Close class="absolute top-0 right-0 bg-red-600 text-red-100 cursor-pointer">
				<CloseIcon class="size-3" />
			</Dialog.Close>
		</Dialog.Content>
	</Dialog.Portal>
</Dialog.Root>
