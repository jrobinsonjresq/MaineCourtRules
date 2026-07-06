<script lang="ts">
	import RuleLayout from '$lib/components/RuleLayout.svelte';
	import { DATA_CRIMINAL_PROCEDURE } from '../data';
	import type { LayoutProps } from './$types';

	const { children }: LayoutProps = $props();
</script>

<RuleLayout title="CRIMINAL PROCEDURE" slug="/criminal-procedure" data={DATA_CRIMINAL_PROCEDURE}>
	{@render children()}
</RuleLayout>
