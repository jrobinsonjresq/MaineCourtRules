export type PROCEDURE_TYPE = {
	id: string;
	name: string;
	rules: {
		slug: string;
		id: string;
		name: string;
		description?: string;
		note?: string;
		isNotLink?: boolean;
	}[];
};
