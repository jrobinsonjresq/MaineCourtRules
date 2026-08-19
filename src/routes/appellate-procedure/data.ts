import type { PROCEDURE_TYPE } from '../../types';

/** Date the bulk of this procedure's rule text was last published.
 *  Individual rules override it with their own `lastmod`. */
export const LASTMOD_APPELLATE_PROCEDURE = '2025-05-12';

export const DATA_APPELLATE_PROCEDURE: PROCEDURE_TYPE[] = [
	{
		id: 'I',
		name: 'GENERAL APPEAL PROCEEDINGS',
		rules: [
			{
				slug: 'rule-1',
				id: 'RULE 1',
				name: 'SCOPE OF RULES '
			},
			{
				slug: 'rule-1a',
				id: 'RULE 1A',
				name: 'TIME COMPUTATION '
			},
			{
				slug: 'rule-1b',
				id: 'RULE 1B',
				name: 'DEFINITIONS'
			},
			{
				slug: 'rule-1c',
				id: 'RULE 1C',
				name: 'SIGNATURES'
			},
			{
				slug: 'rule-1d',
				id: 'RULE 1D',
				name: 'FILING AND FORMATTING OF DOCUMENTS'
			},
			{
				slug: 'rule-1e',
				id: 'RULE 1E',
				name: 'SERVICE OF DOCUMENTS'
			},
			{
				slug: 'rule-2a',
				id: 'RULE 2A',
				name: 'NOTICE AND FILING OF APPEAL'
			},
			{
				slug: 'rule-2b',
				lastmod: '2026-07-06',
				id: 'RULE 2B',
				name: 'TIME FOR APPEAL'
			},
			{
				slug: 'rule-2c',
				id: 'RULE 2C',
				name: 'MULTIPLE APPEALS AND BONDS IN CIVIL CASES'
			},
			{
				slug: 'rule-3',
				id: 'RULE 3',
				name: 'DOCKETING THE APPEAL AND FURTHER TRIAL COURT ACTION'
			},
			{
				slug: 'rule-4',
				lastmod: '2026-08-05',
				id: 'RULE 4',
				name: 'DISMISSAL OF THE APPEAL'
			},
			{
				slug: 'rule-5',
				id: 'RULE 5',
				name: 'RECORD ON APPEAL'
			},
			{
				slug: 'rule-6',
				lastmod: '2026-08-05',
				id: 'RULE 6',
				name: 'FILING THE RECORD WITH THE LAW COURT'
			},
			{
				slug: 'rule-7',
				id: 'RULE 7',
				name: 'SCHEDULE FOR BRIEFING AND CONSIDERATION '
			},
			{
				slug: 'rule-7a',
				lastmod: '2026-08-05',
				id: 'RULE 7A',
				name: 'BRIEFS: FORM AND CONTENT'
			},
			{
				slug: 'rule-8',
				id: 'RULE 8',
				name: 'APPENDIX TO THE BRIEFS'
			},
			{
				slug: 'rule-9',
				id: 'RULE 9',
				name: '[RESERVED] '
			},
			{
				slug: 'rule-10',
				id: 'RULE 10',
				name: 'MOTIONS AND OTHER PAPERS IN THE LAW COURT'
			},
			{
				slug: 'rule-11',
				id: 'RULE 11',
				name: 'CONSIDERATION BY THE LAW COURT'
			},
			{
				slug: 'rule-12',
				id: 'RULE 12',
				name: 'COMPOSITION, CONCURRENCE, AND SESSIONS OF THE LAW COURT'
			},
			{
				slug: 'rule-12a',
				lastmod: '2026-08-05',
				id: 'RULE 12A',
				name: 'THE CLERK OF THE LAW COURT'
			},
			{
				slug: 'rule-12b',
				id: 'RULE 12B',
				name: 'PUBLIC ACCESS TO PROCEEDINGS AND RECORDS'
			},
			{
				slug: 'rule-13',
				id: 'RULE 13',
				name: 'COSTS AND INTEREST ON JUDGMENTS IN CIVIL CASES'
			},
			{
				slug: 'rule-14',
				id: 'RULE 14',
				name: 'MANDATE; RECONSIDERATION OF DECISIONS; AND SUSPENSION OF THE RULES IN THE LAW COURT'
			},
			{
				slug: 'rules-15-18',
				id: 'RULE 15 - 18',
				name: '[RESERVED] '
			}
		]
	},
	{
		id: 'II',
		name: 'SPECIAL APPEAL PROCEEDINGS',
		rules: [
			{
				slug: 'rule-19',
				lastmod: '2026-08-05',
				id: 'RULE 19',
				name: 'DISCRETIONARY CRIMINAL APPEALS'
			},
			{
				slug: 'rule-20',
				lastmod: '2026-08-05',
				id: 'RULE 20',
				name: 'APPEAL OF SENTENCE'
			},
			{
				slug: 'rule-21',
				id: 'RULE 21',
				name: 'CRIMINAL APPEALS BY THE STATE'
			},
			{
				slug: 'rule-22',
				id: 'RULE 22',
				name: 'REVIEW OF RULINGS AND ORDERS OF THE PUBLIC UTILITIES COMMISSION'
			},
			{
				slug: 'rule-23',
				id: 'RULE 23',
				name: "REVIEW OF DECISIONS OF THE WORKERS' COMPENSATION BOARD AND APPELLATE DIVISION "
			},
			{
				slug: 'rule-24',
				lastmod: '2026-08-05',
				id: 'RULE 24',
				name: 'REPORT OF CASES'
			},
			{
				slug: 'rule-25',
				id: 'RULE 25',
				name: 'CERTIFICATION OF QUESTIONS OF LAW BY FEDERAL COURTS TO THE LAW COURT '
			}
		]
	}
];
