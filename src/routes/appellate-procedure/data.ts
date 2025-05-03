import type { PROCEDURE_TYPE } from '../../types';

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
			}
		]
	},
	{
		id: 'II',
		name: 'SPECIAL APPEAL PROCEEDINGS',
		rules: [
			{
				slug: 'rule-19',
				id: 'RULE 19',
				name: 'DISCRETIONARY CRIMINAL APPEALS '
			}
		]
	}
];
