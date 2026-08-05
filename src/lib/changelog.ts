export type ChangelogEntry = {
	date: string;
	summary: string;
	details?: string[];
};

// Newest first. Add an entry whenever a content-audit pass corrects rule
// text against the state's current publications.
export const CHANGELOG: ChangelogEntry[] = [
	{
		date: '2026-08-05',
		summary:
			'Audited all four rule sets against the Maine Judicial Branch’s current publications and corrected several discrepancies.',
		details: [
			'Civil Procedure: restored a truncated sentence in Rule 46, a missing period in Rule 4A, stale cross-references in Rules 100 and 101, a dropped subsection in Rule 127, and a full rewrite of Rule 126 to match its restructured Title 18-C probate-jurisdiction provisions.',
			'Criminal Procedure: restored a missing alternative-complaint clause in Rule 3(b) and a missing 2021-era subsection in Rule 4 (with the rest of the rule relettered accordingly), plus several stale table-of-contents captions.',
			'Evidence: added the October 2025 Rule 804(b)(6) forfeiture-by-wrongdoing hearsay exception, which is not yet folded into the state’s combined PDF, plus several table-of-contents wording corrections.',
			'Appellate Procedure: fixed several transcription typos (dropped hyphens and spaces).'
		]
	}
];
