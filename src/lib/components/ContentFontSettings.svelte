<script lang="ts">
	import { Popover } from 'bits-ui';
	import FontSettingsIcon from '$lib/components/icon/FontSettingsIcon.svelte';
	import { contentFontSettingStore } from '$lib/stores/settings.svelte';
	import { untrack } from 'svelte';
	import { page } from '$app/state';

	const optionsFontFamily = [
		{ label: 'Literata', value: 'var(--font-literata)' },
		{ label: 'Newsreader', value: 'var(--font-newsreader)' },
		{ label: 'Merriweather', value: 'var(--font-merriweather)' },
		{ label: 'Inter', value: 'var(--font-inter)' },
		{ label: 'Roboto', value: 'var(--font-roboto)' },
		{ label: 'Noto Sans', value: 'var(--font-noto-sans)' }
	];
	const optionsFontSize = [
		{ label: 'Tiny', value: ['font-tiny-title', 'font-tiny-body'] },
		{ label: 'Small', value: ['font-small-title', 'font-small-body'] },
		{ label: 'Medium', value: ['font-medium-title', 'font-medium-body'] },
		{ label: 'Large', value: ['font-large-title', 'font-large-body'] },
		{ label: 'Very Large', value: ['font-very-large-title', 'font-very-large-body'] }
	];
	$effect(() => {
		page.url.pathname;
		untrack(() => {
			onChangeFontFamily(contentFontSettingStore.family);
			onChangeFontSize(contentFontSettingStore.size.toString());
		});
	});
	const onChangeFontFamily = (v: string) => {
		const title = document.querySelector('#content-main .title') as HTMLDivElement;
		const body = document.querySelector('#content-main .body') as HTMLDivElement;
		//
		title.style.setProperty('font-family', v);
		body.style.setProperty('font-family', v);
	};
	const onChangeFontSize = (v: string) => {
		const title = document.querySelector('#content-main .title') as HTMLDivElement;
		const body = document.querySelector('#content-main .body') as HTMLDivElement;
		//
		const value = optionsFontSize[parseInt(v)]?.value || optionsFontSize[1].value;
		const titleClassList = optionsFontSize.map((x) => x.value[0]);
		const bodyClassList = optionsFontSize.map((x) => x.value[1]);
		//
		titleClassList.forEach((x) => title.classList.remove(x));
		bodyClassList.forEach((x) => body.classList.remove(x));
		//
		title.classList.add(value[0]);
		body.classList.add(value[1]);
	};
</script>

<Popover.Root>
	<Popover.Trigger
		class="fixed bottom-[calc(12vh+44px)] top-auto md:bottom-auto md:top-[117px] p-2 sm:p-1 shadow-xl aspect-square right-4 bg-black text-gray-100 cursor-pointer active:scale-95 hover:bg-gray-800 transition-all duration-200 z-20 animate-in slide-in-from-right-4 duration-300"
	>
		<FontSettingsIcon class="size-6 sm:size-8" />
	</Popover.Trigger>
	<Popover.Portal>
		<Popover.Content
			class="border-yellow-800/20 bg-yellow-50 shadow-xl popover-animate z-30 w-full max-w-[320px] border p-2.5"
			sideOffset={8}
			side="left"
		>
			<div class="flex flex-col gap-2.5 pb-6 w-[min(calc(100vw-96px),256px)]">
				<!-- svelte-ignore a11y_consider_explicit_label -->
				<button type="button" class="sr-only"></button>
				<h3 class="text-lg font-semibold">Settings</h3>
				<div>
					<label for="font" class="mb-1 block text-sm text-gray-700"> Select font </label>
					<select
						class="w-full bg-white border border-gray-100 px-3 py-1.5 focus:ring-2 focus:ring-gray-500"
						onchange={(e) => onChangeFontFamily(e.currentTarget.value)}
						bind:value={contentFontSettingStore.family}
					>
						{#each optionsFontFamily as f (f.label)}
							<option value={f.value}>{f.label}</option>
						{/each}
					</select>
				</div>
				<div>
					<label for="font" class="mb-1 block text-sm text-gray-700"> Select font size</label>
					<select
						class="w-full bg-white border border-gray-100 px-3 py-1.5 focus:ring-2 focus:ring-gray-500"
						onchange={(e) => onChangeFontSize(e.currentTarget.value)}
						bind:value={contentFontSettingStore.size}
					>
						{#each optionsFontSize as f, i (f.label)}
							<option value={i}>{f.label}</option>
						{/each}
					</select>
				</div>
			</div>
		</Popover.Content>
	</Popover.Portal>
</Popover.Root>
