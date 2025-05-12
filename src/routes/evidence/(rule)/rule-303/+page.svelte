<script>
	import Seo from '$lib/components/SEO.svelte';
	import { fade } from 'svelte/transition';

	const title = 'RULE 303. PRESUMPTIONS IN CRIMINAL CASES';
</script>

<Seo {title} />

<div id="content-main" in:fade>
	<h1 class="title">{title}</h1>
	<div class="body">
		<p>
			(a) Scope. This rule governs the application of statutory and common law presumptions,
			including statutory provisions that certain facts are prima facie evidence of other facts or
			of guilt in criminal cases.
		</p>

		<p>
			(b) Submission to jury. The court may not direct a verdict against an accused based on a
			presumption or statutory provisions that certain facts are prima facie evidence of other facts
			or of guilt. The court may permit a jury to infer guilt or a fact relevant to guilt based on a
			statutory or common law presumption or prima facie evidence, if the evidence as a whole
			supports guilt beyond a reasonable doubt.
		</p>

		<p>
			(c) Instructing the jury. Whenever the existence of a presumed fact against the accused is
			submitted to the jury, the court in instructing the jury should avoid charging in terms of a
			presumption. The charge must include an instruction that the jurors may draw reasonable
			inferences from facts proved beyond a reasonable doubt and may convict the accused in reliance
			upon an inference of fact if they conclude that such inference is valid and if the inference
			convinces them of guilt beyond a reasonable doubt and not otherwise
		</p>
	</div>
</div>
