<script>
	import Seo from '$lib/components/SEO.svelte';
	import { fade } from 'svelte/transition';
</script>

<Seo />

<div id="sets-rules" in:fade>
	<a href="/civil-procedure/">
		<img src="/CivPro.svg" alt="Maine Rules of Civil Procedure" class="size-16" />
		<p>CIVIL PROCEDURE</p>
	</a>
	<a href="/criminal-procedure/">
		<img src="/CrimPro.svg" alt="Maine Rules of Criminal Procedure" class="size-16" />
		<p>CRIMINAL PROCEDURE</p>
	</a>
	<a href="/appellate-procedure/">
		<img src="/AppPro.svg" alt="Maine Rules of Appellate Procedure" class="size-16" />
		<p>APPELLATE PROCEDURE</p>
	</a>
	<a href="/evidence/">
		<img src="/Evidence.svg" alt="Maine Rules of Evidence" class="size-16" />
		<p>EVIDENCE</p>
	</a>
</div>
