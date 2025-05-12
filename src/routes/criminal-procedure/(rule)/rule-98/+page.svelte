<script>
	import Seo from '$lib/components/SEO.svelte';
	import { fade } from 'svelte/transition';

	const title = 'RULE 98. DNA ANALYSIS RESULTS';
</script>

<Seo {title} />

<div id="content-main" in:fade>
	<h1 class="title">{title}</h1>
	<div class="body">
		<p>
			&emsp;(a) Compliance With 15 M.R.S. § 2138(8). The DNA analysis results shall be provided by
			the crime lab to the court, the person, and the attorney for the State. Upon motion by the
			person or the attorney for the State, the court may order that copies of the analysis
			protocols, laboratory procedures, laboratory notes, and other relevant records compiled by the
			crime lab be provided to the court, the person, and the attorney for the State.
		</p>

		<p>
			&emsp;(b) Analysis Results Other Than That the Person Is Not the Source of the Evidence. If
			the results of the DNA analysis are inconclusive or show that the person is the source of the
			evidence, the court shall deny any motion for a new trial as provided under 15 M.R.S. §
			2138(8)(A).
		</p>

		<p>
			&emsp;(c) Analysis Results Showing the Person Is Not the Source of the Evidence. If the
			results of the DNA analysis show that the person is not the source of the evidence, the court
			shall assign counsel if the court finds that the person is indigent under Rule 96(b) and shall
			hold a hearing as provided under 15 M.R.S. § 2138(10).
		</p>

		<p>
			&emsp;(d) Request for Reanalysis by the Attorney for the State. If the analysis results show
			the person is not the source of the evidence, upon motion of the attorney for the State, the
			court shall order reanalysis of the evidence and shall stay the hearing pending the results of
			DNA analysis.
		</p>
	</div>
</div>
