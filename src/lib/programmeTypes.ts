// What kind of session a programme is, e.g. a home-education course or a holiday club.
// Set per programme in the CMS (Community & Youth Page → Programmes → Type). Shown as a coloured
// label on programme cards and pages, and used for the filter buttons on the Community & Youth page.
import content from '$lib/content/programmes.json';

export type ProgrammeTypeInfo = {
	value: string;
	label: string;
	/** Plural, for the filter buttons */
	plural: string;
	/** Tailwind classes for the label */
	classes: string;
};

export const PROGRAMME_TYPES: ProgrammeTypeInfo[] = [
	{ value: 'home-education', label: 'Home education', plural: 'Home education', classes: 'bg-emerald-400/15 text-emerald-300 border-emerald-400/50' },
	{ value: 'holiday-club', label: 'Holiday club', plural: 'Holiday clubs', classes: 'bg-sky-400/15 text-sky-300 border-sky-400/50' },
	{ value: 'day-workshop', label: 'Day workshop', plural: 'Day workshops', classes: 'bg-amber-400/15 text-amber-300 border-amber-400/50' },
	{ value: 'weekly-course', label: 'Weekly course', plural: 'Weekly courses', classes: 'bg-violet-400/15 text-violet-300 border-violet-400/50' },
	{ value: 'after-school', label: 'After school', plural: 'After school', classes: 'bg-pink-400/15 text-pink-300 border-pink-400/50' }
];

export function typeInfo(value?: string): ProgrammeTypeInfo | undefined {
	return PROGRAMME_TYPES.find((t) => t.value === value);
}

/** The type set in programmes.json for a programme page address, e.g. /programmes/eco-future */
export function typeForPath(path: string): ProgrammeTypeInfo | undefined {
	const p = content.programmes.find((x) => x.href === path.replace(/\/+$/, '')) as { type?: string } | undefined;
	return typeInfo(p?.type);
}
