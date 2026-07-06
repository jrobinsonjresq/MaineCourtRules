<script lang="ts">
	import ProcedureLanding from '$lib/components/ProcedureLanding.svelte';
	import { DATA_APPELLATE_PROCEDURE } from './data';
</script>

<ProcedureLanding
	title="Maine Rules of Appellate Procedure"
	slug="/appellate-procedure"
	data={DATA_APPELLATE_PROCEDURE}
	reviewedNote={[
		'Last reviewed and edited September 30, 2024',
		'Includes amendments effective November 1, 2024'
	]}
/>
