<script lang="ts">
	import ProcedureLanding from '$lib/components/ProcedureLanding.svelte';
	import { DATA_CRIMINAL_PROCEDURE } from './data';
</script>

<ProcedureLanding
	title="Maine Rules of Criminal Procedure"
	slug="/criminal-procedure"
	data={DATA_CRIMINAL_PROCEDURE}
	reviewedNote={[
		'Last reviewed and edited April 16, 2025',
		'Including amendments effective May 1, 2025'
	]}
/>
