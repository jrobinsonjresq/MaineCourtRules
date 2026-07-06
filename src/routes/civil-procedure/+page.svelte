<script lang="ts">
	import ProcedureLanding from '$lib/components/ProcedureLanding.svelte';
	import { DATA_CIVIL_PROCEDURE } from './data';
</script>

<ProcedureLanding
	title="Maine Rules of Civil Procedure"
	slug="/civil-procedure"
	data={DATA_CIVIL_PROCEDURE}
	reviewedNote={[
		'Last reviewed and edited September 24, 2024',
		'Includes amendments effective September 23, 2024'
	]}
/>
