<script>
	import Seo from '$lib/components/SEO.svelte';
	import { fade } from 'svelte/transition';

	const title = 'RULE 102. CONFIDENTIALITY';
</script>

<Seo {title} />

<div id="content-main" in:fade>
	<h1 class="title">{title}</h1>
	<div class="body">
		<p>
			&emsp;If a party alleges in an affidavit or a pleading under oath that the health, safety or
			liberty of a party or minor child would be jeopardized by disclosure of identifying
			information appearing in any document filed with the court, the clerk shall seal the
			identifying information and shall not disclose the information to any other party or to the
			general public. Disclosure may be ordered only after a hearing in which the court takes into
			consideration the health, safety, and liberty of the party or minor child and determines that
			the disclosure is in the interest of justice. The court is authorized to enter any orders in
			furtherance of the purposes of this section. A party filing an action for parentage by
			assisted reproduction or gestational carrier agreement may request an order sealing the
			records from the public to protect the privacy of the child and the parties. Adoption records
			are confidential pursuant to 18-A M.R.S. § 9-310.
		</p>
	</div>
</div>
