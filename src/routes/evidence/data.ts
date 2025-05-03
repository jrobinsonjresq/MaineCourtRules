import type { PROCEDURE_TYPE } from '../../types';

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
	}
];
