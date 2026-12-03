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
	sourceNote={'The State has not reissued its combined Rules of Evidence since June 29, 2018. ' +
		'This page incorporates the amendment orders entered since then, so the dates above are ' +
		'the maintainer’s determination from those orders rather than a currency date published ' +
		'by the State. The other three rule sets on this site reproduce the dates the State ' +
		'prints on its own cover pages.'}
/>
