<script lang="ts">
	import ProcedureLanding from '$lib/components/ProcedureLanding.svelte';
	import { DATA_EVIDENCE } from './data';
</script>

<ProcedureLanding
	title="Maine Rules of Evidence"
	slug="/evidence"
	data={DATA_EVIDENCE}
	reviewedNote={[
		'Last reviewed and edited December 2, 2026',
		'Includes amendments effective through November 1, 2026'
	]}
/>
