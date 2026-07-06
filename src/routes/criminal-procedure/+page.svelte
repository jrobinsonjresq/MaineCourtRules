<script lang="ts">
	import ProcedureLanding from '$lib/components/ProcedureLanding.svelte';
	import { DATA_CRIMINAL_PROCEDURE } from './data';
</script>

<ProcedureLanding
	title="Maine Rules of Criminal Procedure"
	slug="/criminal-procedure"
	data={DATA_CRIMINAL_PROCEDURE}
	reviewedNote={[
		'Last reviewed and edited May 3, 2017',
		'Including amendments effective April 4, 2017'
	]}
/>
