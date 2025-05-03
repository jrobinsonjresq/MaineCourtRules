import type { PROCEDURE_TYPE } from '../../types';

export const DATA_CIVIL_PROCEDURE: PROCEDURE_TYPE[] = [
	{
		id: 'I',
		name: 'SCOPE OF RULES - ONE FORM OF ACTION',
		rules: [
			{
				slug: 'rule-1',
				id: 'RULE 1',
				name: 'SCOPE OF RULES'
			},
			{
				slug: 'rule-2',
				id: 'RULE 2',
				name: 'ONE FORM OF ACTION'
			}
		]
	},
	{
		id: 'II',
		name: 'COMMENCEMENT OF ACTION: SERVICE OF PROCESS, PLEADINGS, MOTIONS AND ORDERS',
		rules: [
			{
				slug: 'rule-3',
				id: 'RULE 3',
				name: 'COMMENCEMENT OF ACTION '
			},
			{
				slug: 'rule-4',
				id: 'RULE 4',
				name: 'PROCESS'
			},
			{
				slug: 'rule-4a',
				id: 'RULE 4A',
				name: 'ATTACHMENT'
			},
			{
				slug: 'rule-4b',
				id: 'RULE 4B',
				name: 'TRUSTEE PROCESS'
			},
			{
				slug: 'rule-4c',
				id: 'RULE 4C',
				name: 'ARREST [ABROGATED]'
			},
			{
				slug: 'rule-5',
				id: 'RULE 5',
				name: 'SERVICE, FILING, AND FORM OF PLEADINGS AND OTHER DOCUMENTS'
			},
			{
				slug: 'rule-6',
				id: 'RULE 6',
				name: 'TIME'
			}
		]
	}
];
