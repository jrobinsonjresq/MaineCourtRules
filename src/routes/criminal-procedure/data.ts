import type { PROCEDURE_TYPE } from '../../types';

export const DATA_CRIMINAL_PROCEDURE: PROCEDURE_TYPE[] = [
	{
		id: 'I',
		name: 'SCOPE, PURPOSE, AND CONSTRUCTION',
		rules: [
			{
				slug: 'rule-1',
				id: 'RULE 1',
				name: 'TITLE, SCOPE, AND APPLICATION OF RULES'
			},
			{
				slug: 'rule-2',
				id: 'RULE 2',
				name: 'PURPOSE AND CONSTRUCTION'
			}
		]
	},
	{
		id: 'II',
		name: 'PRELIMINARY PROCEEDINGS',
		rules: [
			{
				slug: 'rule-3',
				id: 'RULE 3',
				name: 'THE COMPLAINT'
			}
		]
	}
];
