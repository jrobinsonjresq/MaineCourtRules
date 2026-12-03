<script lang="ts">
	import ProcedureLanding from '$lib/components/ProcedureLanding.svelte';
	import { DATA_CRIMINAL_PROCEDURE } from './data';
</script>

<ProcedureLanding
	title="Maine Rules of Criminal Procedure"
	slug="/criminal-procedure"
	data={DATA_CRIMINAL_PROCEDURE}
	reviewedNote={[
		'Last reviewed and edited September 24, 2026',
		'Including amendments effective October 1, 2026'
	]}
/>
