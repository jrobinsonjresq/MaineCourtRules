import type { PROCEDURE_TYPE } from '../../types';

/** Date the bulk of this procedure's rule text was last published.
 *  Individual rules override it with their own `lastmod`. */
export const LASTMOD_EVIDENCE = '2025-05-12';

export const DATA_EVIDENCE: PROCEDURE_TYPE[] = [
	{
		id: 'ARTICLE	I',
		name: 'GENERAL PROVISIONS',
		rules: [
			{
				slug: 'rule-101',
				id: 'RULE	101',
				name: 'APPLICABILITY;	DEFINITIONS;	TITLE'
			},
			{
				slug: 'rule-102',
				id: 'RULE 102',
				name: 'PURPOSE'
			},
			{
				slug: 'rule-103',
				id: 'RULE 103',
				name: 'RULINGS	ON	EVIDENCE'
			},
			{
				slug: 'rule-104',
				id: 'RULE 104',
				name: 'PRELIMINARY	QUESTIONS'
			},
			{
				slug: 'rule-105',
				id: 'RULE 105',
				name: 'LIMITING EVIDENCE	 THAT	 IS	 NOT	 ADMISSIBLE	 AGAINST OTHER	PARTIES	OR	FOR	OTHER	PURPOSES'
			},
			{
				slug: 'rule-106',
				id: 'RULE 106',
				name: 'REMAINDER	 OF	 OR	 RELATED	 WRITINGS	 OR	 RECORDED	STATEMENTS'
			}
		]
	},
	{
		id: 'ARTICLE	II',
		name: 'JUDICIAL	NOTICE',
		rules: [
			{
				slug: 'rule-201',
				id: 'RULE	201',
				name: 'JUDICIAL	NOTICE OF ADJUDICATIVE	FACTS'
			}
		]
	},
	{
		id: 'ARTICLE	III',
		name: 'PRESUMPTIONS',
		rules: [
			{
				slug: 'rule-301',
				id: 'RULE	301',
				name: 'PRESUMPTIONS	IN	CIVIL	CASES	GENERALLY'
			},
			{
				slug: 'rule-302',
				id: 'RULE	302',
				name: 'PRESUMPTION	OF	LEGITIMACY'
			},
			{
				slug: 'rule-303',
				id: 'RULE	303',
				name: 'PRESUMPTIONS	IN	CRIMINAL	CASES'
			}
		]
	},
	{
		id: 'ARTICLE	IV',
		name: 'RELEVANCE	AND	ITS	LIMITS',
		rules: [
			{
				slug: 'rule-401',
				id: 'RULE	401',
				name: 'TEST	FOR	RELEVANT	EVIDENCE'
			},
			{
				slug: 'rule-402',
				id: 'RULE	402',
				name: 'GENERAL	ADMISSIBILITY	OF	RELEVANT	EVIDENCE'
			},
			{
				slug: 'rule-403',
				id: 'RULE	403',
				name: 'EXCLUDING RELEVANT	 EVIDENCE	 FOR PREJUDICE,	CONFUSION,	WASTE	OF	TIME,	OR	OTHER	REASONS'
			},
			{
				slug: 'rule-404',
				id: 'RULE	404',
				name: 'CHARACTER	EVIDENCE;	CRIMES	OR	OTHER	ACTS'
			},
			{
				slug: 'rule-405',
				id: 'RULE	405',
				name: 'METHODS	OF	PROVING	CHARACTER'
			},
			{
				slug: 'rule-406',
				id: 'RULE	406',
				name: 'HABIT;	ROUTINE	PRACTICE'
			},
			{
				slug: 'rule-407',
				id: 'RULE	407',
				name: 'SUBSEQUENT	 REMEDIAL	 MEASURES;	 NOTIFICATION	 OF	DEFECT'
			},
			{
				slug: 'rule-408',
				id: 'RULE	408',
				name: 'COMPROMISE	OFFERS	AND	NEGOTIATIONS'
			},
			{
				slug: 'rule-409',
				id: 'RULE	409',
				name: 'OFFERS	TO	PAY MEDICAL	AND	SIMILAR	EXPENSES'
			},
			{
				slug: 'rule-410',
				id: 'RULE	410',
				name: 'PLEAS,	PLEA	DISCUSSIONS,	AND	RELATED	STATEMENTS'
			},
			{
				slug: 'rule-411',
				id: 'RULE	411',
				name: 'LIABILITY	INSURANCE'
			},
			{
				slug: 'rule-412',
				lastmod: '2026-03-31',
				id: 'RULE	412',
				name: 'SEX-OFFENSE	 CASES:	 THE	 VICTIM’S	 SEXUAL	 BEHAVIOR	 OR	PREDISPOSITION'
			},
			{
				slug: 'rule-413',
				id: 'RULE	413',
				name: 'PROTECTION	OF	PRIVACY	IN	COURT	PROCEEDINGS'
			}
		]
	},
	{
		id: 'ARTICLE	V',
		name: 'PRIVILEGES',
		rules: [
			{
				slug: 'rule-501',
				id: 'RULE	501',
				name: 'PRIVILEGES	RECOGNIZED	ONLY	AS	PROVIDED BY	LAW'
			},
			{
				slug: 'rule-502',
				id: 'RULE	502',
				name: 'LAWYER-CLIENT	PRIVILEGE'
			},
			{
				slug: 'rule-503',
				id: 'RULE	503',
				name: 'HEALTH	 CARE	 PROFESSIONAL,	 MENTAL	 HEALTH	PROFESSIONAL, AND	 LICENSED	 COUNSELING	PROFESSIONAL	PATIENT	PRIVILEGE'
			},
			{
				slug: 'rule-504',
				id: 'RULE	504',
				name: 'SPOUSAL PRIVILEGE'
			},
			{
				slug: 'rule-505',
				id: 'RULE	505',
				name: 'RELIGIOUS	PRIVILEGE'
			},
			{
				slug: 'rule-506',
				id: 'RULE	506',
				name: 'POLITICAL	VOTE'
			},
			{
				slug: 'rule-507',
				id: 'RULE	507',
				name: 'TRADE	SECRETS'
			},
			{
				slug: 'rule-508',
				id: 'RULE	508',
				name: 'SECRETS	 OF	 STATE	 AND	 OTHER	 OFFICIAL	 INFORMATION;	GOVERNMENTAL	PRIVILEGES'
			},
			{
				slug: 'rule-509',
				id: 'RULE	509',
				name: 'IDENTITY	OF	INFORMANT'
			},
			{
				slug: 'rule-510',
				id: 'RULE	510',
				name: 'WAIVER	OF	PRIVILEGE	BY	VOLUNTARY	DISCLOSURE'
			},
			{
				slug: 'rule-511',
				id: 'RULE	511',
				name: 'PRIVILEGED	 MATTER	 DISCLOSED	 UNDER	 COMPULSION	 OR	WITHOUT	OPPORTUNITY	TO	CLAIM	THE	PRIVILEGE'
			},
			{
				slug: 'rule-512',
				id: 'RULE	512',
				name: 'COMMENT	UPON	OR	 INFERENCE	 FROM	CLAIM	OF	PRIVILEGE IN	CRIMINAL	CASES;	INSTRUCTION'
			},
			{
				slug: 'rule-513',
				id: 'RULE	513',
				name: 'CLAIM	OF	PRIVILEGE	IN	CIVIL	CASES'
			},
			{
				slug: 'rule-514',
				id: 'RULE	514',
				name: 'MEDIATOR’S	PRIVILEGE'
			}
		]
	},
	{
		id: 'ARTICLE	VI',
		name: 'WITNESSES',
		rules: [
			{
				slug: 'rule-601',
				id: 'RULE	601',
				name: 'COMPETENCY	TO	TESTIFY	IN	GENERAL'
			},
			{
				slug: 'rule-602',
				id: 'RULE 602',
				name: 'NEED	FOR PERSONAL	KNOWLEDGE'
			},
			{
				slug: 'rule-603',
				id: 'RULE 603',
				name: 'OATH	OR	AFFIRMATION TO	TESTIFY	TRUTHFULLY'
			},
			{
				slug: 'rule-604',
				id: 'RULE 604',
				name: 'INTERPRETERS'
			},
			{
				slug: 'rule-605',
				id: 'RULE 605',
				name: 'JUDGE’S	COMPETENCY	AS	A	WITNESS'
			},
			{
				slug: 'rule-606',
				id: 'RULE 606',
				name: 'JUROR’S	COMPETENCY	AS	A	WITNESS'
			},
			{
				slug: 'rule-607',
				id: 'RULE 607',
				name: 'WHO	MAY	IMPEACH A	WITNESS'
			},
			{
				slug: 'rule-608',
				id: 'RULE 608',
				name: 'A	 WITNESS’S	 CHARACTER	 FOR	 TRUTHFULNESS	 OR	UNTRUTHFULNESS'
			},
			{
				slug: 'rule-609',
				id: 'RULE 609',
				name: 'IMPEACHMENT	BY	EVIDENCE	OF	A	CRIMINAL	CONVICTION'
			},
			{
				slug: 'rule-610',
				id: 'RULE 610',
				name: 'RELIGIOUS	BELIEFS	OR	OPINIONS'
			},
			{
				slug: 'rule-611',
				id: 'RULE 611',
				name: 'MODE	 AND	 ORDER	 OF	 EXAMINING	 WITNESSES	 AND	PRESENTING	EVIDENCE'
			},
			{
				slug: 'rule-612',
				id: 'RULE 612',
				name: 'WRITING	USED	TO	REFRESH A	WITNESS’S MEMORY'
			},
			{
				slug: 'rule-613',
				id: 'RULE 613',
				name: 'WITNESS’S	PRIOR	STATEMENT'
			},
			{
				slug: 'rule-614',
				id: 'RULE 614',
				name: 'COURT’S	CALLING	OR	EXAMINING	A	WITNESS'
			},
			{
				slug: 'rule-615',
				id: 'RULE 615',
				name: 'EXCLUDING	WITNESSES'
			},
			{
				slug: 'rule-616',
				id: 'RULE 616',
				name: 'ILLUSTRATIVE	AIDS'
			}
		]
	},
	{
		id: 'ARTICLE	VII',
		name: 'OPINIONS	AND	EXPERT	TESTIMONY',
		rules: [
			{
				slug: 'rule-701',
				id: 'RULE	701',
				name: 'OPINION	TESTIMONY	BY	LAY	WITNESSES'
			},
			{
				slug: 'rule-702',
				id: 'RULE	702',
				name: 'TESTIMONY	BY	EXPERT	WITNESSES'
			},
			{
				slug: 'rule-703',
				id: 'RULE	703',
				name: 'BASIS	OF	AN	EXPERT’S	OPINION	TESTIMONY'
			},
			{
				slug: 'rule-704',
				id: 'RULE	704',
				name: 'OPINION	ON	AN	ULTIMATE	ISSUE'
			},
			{
				slug: 'rule-705',
				id: 'RULE	705',
				name: 'DISCLOSING THE FACTS	OR	DATA	UNDERLYING	AN	EXPERT’S OPINION'
			},
			{
				slug: 'rule-706',
				id: 'RULE	706',
				name: 'COURT-APPOINTED	EXPERT	WITNESSES'
			}
		]
	},
	{
		id: 'ARTICLE	VIII',
		name: 'HEARSAY',
		rules: [
			{
				slug: 'rule-801',
				id: 'RULE	801',
				name: 'DEFINITIONS THAT	 APPLY	 TO	 THIS	 ARTICLE;	 EXCLUSIONS	FROM	HEARSAY'
			},
			{
				slug: 'rule-802',
				id: 'RULE	802',
				name: 'THE	RULE	AGAINST	HEARSAY'
			},
			{
				slug: 'rule-803',
				id: 'RULE	803',
				name: 'EXCEPTIONS	TO	THE	RULE	AGAINST	HEARSAY—REGARDLESS OF	WHETHER	THE	DECLARANT	IS	AVAILABLE	AS	A	WITNESS'
			},
			{
				slug: 'rule-804',
				lastmod: '2026-08-05',
				id: 'RULE	804',
				name: 'EXCEPTIONS	 TO	 THE	 RULE	 AGAINST	 HEARSAY—WHEN	 THE DECLARANT	IS	UNAVAILABLE	AS	A	WITNESS'
			},
			{
				slug: 'rule-805',
				id: 'RULE	805',
				name: 'HEARSAY	WITHIN	HEARSAY'
			},
			{
				slug: 'rule-806',
				id: 'RULE	806',
				name: 'ATTACKING	 AND	 SUPPORTING THE	 DECLARANT’S CREDIBILITY'
			}
		]
	},
	{
		id: 'ARTICLE	IX',
		name: 'AUTHENTICATION	AND	IDENTIFICATION',
		rules: [
			{
				slug: 'rule-901',
				id: 'RULE	901',
				name: 'AUTHENTICATING	OR	IDENTIFYING	EVIDENCE'
			},
			{
				slug: 'rule-902',
				lastmod: '2026-12-02',
				id: 'RULE	902',
				name: 'EVIDENCE	THAT	IS	SELF-AUTHENTICATING'
			},
			{
				slug: 'rule-903',
				lastmod: '2026-08-05',
				id: 'RULE	903',
				name: 'SUBSCRIBING WITNESS’S TESTIMONY	UNNECESSARY'
			}
		]
	},
	{
		id: 'ARTICLE	X',
		name: 'CONTENTS	 OF WRITINGS,	 RECORDINGS,	 AND PHOTOGRAPHS',
		rules: [
			{
				slug: 'rule-1001',
				id: 'RULE	1001',
				name: 'DEFINITIONS THAT	APPLY	TO	THIS	ARTICLE'
			},
			{
				slug: 'rule-1002',
				id: 'RULE	1002',
				name: 'REQUIREMENT	OF	THE	ORIGINAL'
			},
			{
				slug: 'rule-1003',
				id: 'RULE	1003',
				name: 'RESERVED.'
			},
			{
				slug: 'rule-1004',
				id: 'RULE	1004',
				name: 'ADMISSIBILITY	OF	OTHER	EVIDENCE	OF	CONTENT'
			},
			{
				slug: 'rule-1005',
				id: 'RULE	1005',
				name: 'COPIES	OF	PUBLIC	RECORDS TO	PROVE	CONTENT'
			},
			{
				slug: 'rule-1006',
				id: 'RULE	1006',
				name: 'SUMMARIES TO	PROVE	CONTENT'
			},
			{
				slug: 'rule-1007',
				id: 'RULE	1007',
				name: 'TESTIMONY	OR	STATEMENT	OF	A	PARTY	TO	PROVE	CONTENT'
			},
			{
				slug: 'rule-1008',
				id: 'RULE	1008',
				name: 'FUNCTIONS	OF	THE	COURT	AND	JURY'
			}
		]
	},
	{
		id: 'ARTICLE XI',
		name: 'MISCELLANEOUS	RULES',
		rules: []
	}
];
