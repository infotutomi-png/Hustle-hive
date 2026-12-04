// Who a programme is for. Set per programme in the CMS (Community & Youth Page → Programmes → Who it's for).
// Shown as the three "Find your programme" routes at the top of the Community & Youth page;
// each one filters the programme list (linkable as /community?for=adults#programmes).

export type AudienceInfo = {
	value: string;
	title: string;
	text: string;
	icon: 'rocket' | 'graduation' | 'briefcase';
};

export const AUDIENCES: AudienceInfo[] = [
	{
		value: 'young-people',
		title: 'Children & young people',
		text: 'Holiday clubs, outdoor courses and creative workshops.',
		icon: 'rocket'
	},
	{
		value: 'home-education',
		title: 'Home education',
		text: 'Small-group, practical learning with AQA Unit Award opportunities.',
		icon: 'graduation'
	},
	{
		value: 'adults',
		title: 'Adult learning & enterprise',
		text: 'Creative skills, business development and funded opportunities.',
		icon: 'briefcase'
	}
];

export function audienceInfo(value?: string | null): AudienceInfo | undefined {
	return AUDIENCES.find((a) => a.value === value);
}
