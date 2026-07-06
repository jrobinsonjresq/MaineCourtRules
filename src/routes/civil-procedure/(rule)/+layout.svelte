<script lang="ts">
	import RuleLayout from '$lib/components/RuleLayout.svelte';
	import { DATA_CIVIL_PROCEDURE } from '../data';
	import type { LayoutProps } from './$types';

	const { children }: LayoutProps = $props();
</script>

<RuleLayout title="CIVIL PROCEDURE" slug="/civil-procedure" data={DATA_CIVIL_PROCEDURE}>
	{@render children()}
</RuleLayout>
