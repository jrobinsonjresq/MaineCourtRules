<script lang="ts">
	import RuleLayout from '$lib/components/RuleLayout.svelte';
	import { DATA_APPELLATE_PROCEDURE } from '../data';
	import type { LayoutProps } from './$types';

	const { children }: LayoutProps = $props();
</script>

<RuleLayout title="APPELLATE PROCEDURE" slug="/appellate-procedure" data={DATA_APPELLATE_PROCEDURE}>
	{@render children()}
</RuleLayout>
