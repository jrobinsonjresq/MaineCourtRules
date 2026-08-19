<script lang="ts">
	import ProcedureLanding from '$lib/components/ProcedureLanding.svelte';
	import { DATA_EVIDENCE } from './data';
</script>

<ProcedureLanding
	title="Maine Rules of Evidence"
	slug="/evidence"
	data={DATA_EVIDENCE}
	reviewedNote={[
		'Last reviewed and edited August 5, 2026',
		'Includes amendment effective October 14, 2025'
	]}
/>
