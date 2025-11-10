<script>
	import Seo from '$lib/components/SEO.svelte';
	import { fade } from 'svelte/transition';
</script>

<Seo />

<div id="sets-rules" in:fade>
	<a href="/civil-procedure">
		<img src="/CivPro.svg" alt="MAINE RULES OF CIVIL PROCEDURE" class="size-16" />
		<p>CIVIL PROCEDURE</p>
	</a>
	<a href="/criminal-procedure">
		<img src="/CrimPro.svg" alt="MAINE RULES OF CRIMINAL PROCEDURE" class="size-16" />
		<p>CRIMINAL PROCEDURE</p>
	</a>
	<a href="/appellate-procedure">
		<img src="/AppPro.svg" alt="MAINE RULES OF APPELLATE PROCEDURE" class="size-16" />
		<p>APPELLATE PROCEDURE</p>
	</a>
	<a href="/evidence">
		<img src="/Evidence.svg" alt="MAINE RULES OF EVIDENCE" class="size-16" />
		<p>EVIDENCE</p>
	</a>
</div>
