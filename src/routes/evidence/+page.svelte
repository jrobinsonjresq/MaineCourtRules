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
	sourceNote={'Maintainer’s Note: Based on a review of its website, it does not appear the Maine ' +
		'Judicial Branch has reissued its combined Rules of Evidence PDF since June 29, 2018. ' +
		'This page incorporates the amendment orders entered by the Law Court since that date, ' +
		'so the currency dates stated above are based on the maintainer’s determination rather ' +
		'than a date published by the Law Court itself. The other three rule sets on this site ' +
		'reproduce the dates the Court prints on the cover pages of its official publications.'}
/>
