<script lang="ts">
	import { page } from '$app/state';
	import ErrorIcon from '$lib/components/icon/ErrorIcon.svelte';
</script>

<div id="error-content">
	<div class="flex flex-col">
		<ErrorIcon class="size-20 text-red-600 mx-auto mb-2.5" />
		<div>
			<p class="text-base sm:text-xl mb-2">{page.status}: {page.error?.message}</p>
			<button onclick={() => history.back()} type="button" class="link">Go back</button> or
			<a href="/" class="link">Home</a>
		</div>
	</div>
</div>

<style lang="postcss">
	@reference "tailwindcss";
	#error-content {
		@apply text-center flex items-center justify-center grow min-h-[300px] p-4;
	}
</style>
