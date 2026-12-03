// Hive Unlocked: community funding for programmes. Managed in the CMS (Hive Unlocked funding),
// stored in src/lib/content/funding.json. Only payments marked as received count towards a cohort.
//
// How the numbers work:
// - Each cohort has a target (e.g. £2,500) shared by its learners (e.g. 10), so the full price is target ÷ learners.
// - Received sponsorship lowers the price equally for every learner.
// - Money beyond a cohort's target rolls on to the next cohort in the list (and is "held for a future cohort"
//   if there isn't one yet).
// - Cohorts that aren't approved are shown only as a future funding opportunity, never as a confirmed programme.
//
// Programmes with model "places" (e.g. Outdoor Resilience, for schools) are always free to attend: sponsorship
// buys places (a cohort's target ÷ its learners per place) and only funded places are offered. Their pages show
// funded places instead of a price.
import content from '$lib/content/funding.json';
import { supporters, type Supporter } from '$lib/supporters';

export type Contribution = { supporter?: string; amount: number; received: boolean; date?: string; note?: string };
type CohortConfig = {
	name: string;
	approved: boolean;
	target: number;
	learners: number;
	dates?: string;
	finalPrice?: number | null;
	bookingUrl?: string;
	contributions?: Contribution[];
};
type ProgrammeConfig = {
	id: string;
	name: string;
	pageHref: string;
	image?: string;
	weeks: number;
	/** "price" (default): sponsorship lowers the price for families. "places": free to attend, sponsorship funds places */
	model?: 'price' | 'places';
	/** Optional explanation for this programme's funding card, in place of the general one */
	intro?: string;
	majorSponsorAmount?: number;
	exampleAmounts?: number[];
	/** What sponsors of this programme get */
	benefits?: string[];
	cohorts: CohortConfig[];
};

export type Cohort = CohortConfig & {
	/** Received money recorded against this cohort */
	received: number;
	/** Received money rolled on from earlier cohorts */
	rolledIn: number;
	/** Money counted towards this cohort (never more than the target) */
	secured: number;
	/** Money passed on to the next cohort */
	rolledOut: number;
	remaining: number;
	percent: number;
	fullyFunded: boolean;
	fullPrice: number;
	/** Estimated price per learner now (or the confirmed final price) */
	price: number;
	priceConfirmed: boolean;
	saving: number;
	weekly: number;
};

export type ProgrammeFunding = Omit<ProgrammeConfig, 'cohorts'> & {
	cohorts: Cohort[];
	/** The cohort to show prominently: the first approved one that isn't fully funded, else the latest approved one */
	active?: Cohort;
	/** Approved cohorts before the active one that are fully funded */
	funded: Cohort[];
	/** Cohorts after the active one (approved or not) */
	upcoming: Cohort[];
	/** Received money beyond every cohort's target, held for a future cohort */
	heldForFuture: number;
	/** All received sponsorship for this programme */
	totalReceived: number;
	/** Cost of one place (first cohort's target ÷ learners) */
	placeCost: number;
	/** Whole places paid for by received sponsorship */
	placesFunded: number;
};

/** Whole places a sum of money pays for, given a cohort's target and learners */
export function placesFor(amount: number, target: number, learners: number): number {
	return target > 0 ? Math.floor((amount * learners) / target + 1e-9) : 0;
}

const pence = (n: number) => Math.round(n * 100) / 100;

function build(p: ProgrammeConfig): ProgrammeFunding {
	let carry = 0;
	const cohorts: Cohort[] = p.cohorts.map((c) => {
		const target = Math.max(0, Number(c.target) || 0);
		const learners = Math.max(1, Number(c.learners) || 1);
		const received = (c.contributions ?? []).filter((x) => x.received).reduce((sum, x) => sum + (Number(x.amount) || 0), 0);
		const rolledIn = carry;
		const available = received + rolledIn;
		const secured = Math.min(available, target);
		carry = available - secured;
		const remaining = target - secured;
		const fullPrice = pence(target / learners);
		const estimate = pence(remaining / learners);
		const priceConfirmed = c.finalPrice !== null && c.finalPrice !== undefined && String(c.finalPrice) !== '';
		const price = priceConfirmed ? Number(c.finalPrice) : estimate;
		return {
			...c,
			target,
			learners,
			received,
			rolledIn,
			secured,
			rolledOut: 0,
			remaining,
			percent: target ? Math.min(100, Math.round((secured / target) * 100)) : 100,
			fullyFunded: remaining <= 0,
			fullPrice,
			price,
			priceConfirmed,
			saving: pence(Math.max(0, fullPrice - price)),
			weekly: pence(price / Math.max(1, p.weeks))
		};
	});
	cohorts.forEach((c, i) => {
		if (i < cohorts.length - 1) c.rolledOut = cohorts[i + 1].rolledIn;
	});
	const heldForFuture = carry;
	const totalReceived = cohorts.reduce((sum, c) => sum + c.received, 0);
	const first = cohorts[0];
	const placeCost = first ? pence(first.target / first.learners) : 0;
	const placesFunded = first ? placesFor(totalReceived, first.target, first.learners) : 0;
	if (cohorts.length) cohorts[cohorts.length - 1].rolledOut = heldForFuture;

	const approved = cohorts.filter((c) => c.approved);
	const active = approved.find((c) => !c.fullyFunded) ?? approved[approved.length - 1];
	const activeIndex = active ? cohorts.indexOf(active) : -1;
	return {
		...p,
		cohorts,
		active,
		funded: cohorts.slice(0, Math.max(0, activeIndex)).filter((c) => c.approved && c.fullyFunded),
		upcoming: activeIndex >= 0 ? cohorts.slice(activeIndex + 1) : cohorts.filter((c) => !c.approved),
		heldForFuture,
		totalReceived,
		placeCost,
		placesFunded
	};
}

export const fundingContent = content;
export const fundedProgrammes: ProgrammeFunding[] = (content.programmes as ProgrammeConfig[]).map(build);

export function getFunding(id: string): ProgrammeFunding | undefined {
	return fundedProgrammes.find((p) => p.id === id);
}

/** "£150", or "£14.50" when there are pence */
export function money(n: number): string {
	const whole = Number.isInteger(Math.round(n * 100) / 100);
	return '£' + n.toLocaleString('en-GB', { minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: 2 });
}

/** Total received from one supporter towards a programme (all cohorts) */
function receivedFrom(p: ProgrammeFunding, name: string): number {
	const key = name.trim().toLowerCase();
	return p.cohorts
		.flatMap((c) => (c.contributions ?? []).map((x) => ({ ...x, cohort: c.name })))
		.filter((x) => x.received && x.supporter?.trim().toLowerCase() === key)
		.reduce((sum, x) => sum + (Number(x.amount) || 0), 0);
}

/** Cohorts a supporter has given to (received payments only) */
function cohortsFrom(p: ProgrammeFunding, name: string): string[] {
	const key = name.trim().toLowerCase();
	return p.cohorts
		.filter((c) => (c.contributions ?? []).some((x) => x.received && x.supporter?.trim().toLowerCase() === key))
		.map((c) => c.name);
}

export type ProgrammeSupporter = Supporter & { major: boolean; cohorts: string[] };

/**
 * Hive Heroes for one programme: supporters (from the Hive Heroes list) linked to this programme,
 * or with a received payment recorded against one of its cohorts. Major sponsors first.
 */
export function programmeSupporters(id: string): ProgrammeSupporter[] {
	const p = getFunding(id);
	return supporters
		.map((s) => {
			const total = p && s.name ? receivedFrom(p, s.name) : 0;
			return {
				...s,
				major: !!p && total >= (p.majorSponsorAmount ?? Infinity),
				cohorts: p && s.name ? cohortsFrom(p, s.name) : []
			};
		})
		.filter((s) => s.programme === id || s.cohorts.length > 0)
		.sort((a, b) => Number(b.major) - Number(a.major));
}
