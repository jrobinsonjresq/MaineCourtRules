<script lang="ts">
	import RuleLayout from '$lib/components/RuleLayout.svelte';
	import { DATA_EVIDENCE } from '../data';
	import type { LayoutProps } from './$types';

	const { children }: LayoutProps = $props();
</script>

<RuleLayout title="EVIDENCE" slug="/evidence" data={DATA_EVIDENCE}>
	{@render children()}
</RuleLayout>
