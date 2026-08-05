<script lang="ts">
	import ProcedureLanding from '$lib/components/ProcedureLanding.svelte';
	import { DATA_CIVIL_PROCEDURE } from './data';
</script>

<ProcedureLanding
	title="Maine Rules of Civil Procedure"
	slug="/civil-procedure"
	data={DATA_CIVIL_PROCEDURE}
	reviewedNote={[
		'Last reviewed and edited May 14, 2026',
		'Includes amendments effective June 1, 2026'
	]}
/>
