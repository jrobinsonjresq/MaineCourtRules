<script>
	import Seo from '$lib/components/SEO.svelte';
	import { fade } from 'svelte/transition';

	const title = 'RULE 34. ARREST OF JUDGMENT';
</script>

<Seo {title} />

<div id="content-main" in:fade>
	<h1 class="title">{title}</h1>
	<div class="body">
		<p>
			&emsp; The court on motion of a defendant shall arrest judgment if the court was without
			jurisdiction of the crime charged. The motion in arrest of judgment shall be made prior to the
			entry of judgment or within 14 days thereafter or within such further time as the court may
			fix during the 14-day period.
		</p>
	</div>
</div>
