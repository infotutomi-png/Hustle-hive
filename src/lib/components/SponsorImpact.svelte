<script lang="ts">
	// "What your sponsorship could do" for one programme: example amounts worked out from the
	// active cohort's target and learner numbers, sponsor benefits, and enquiry buttons.
	import { money, placesFor, type ProgrammeFunding } from '$lib/funding';
	import ShowAll from '$lib/components/ShowAll.svelte';
	import { folded } from '$lib/showMore';

	interface Props {
		funding: ProgrammeFunding;
		/** Benefits for sponsors of this programme */
		benefits: string[];
		/** What else businesses could give, e.g. "materials, prizes or equipment" */
		inKind?: string;
	}

	let { funding, benefits, inKind = 'materials or equipment' }: Props = $props();

	const c = $derived(funding.active);
	// Phones show the first three amounts until "Show all" is pressed
	let allAmounts = $state(false);
	const amounts = $derived((funding.exampleAmounts ?? []).filter((a) => a > 0));

	const places = $derived(funding.model === 'places');

	function explain(amount: number): string {
		if (!c) return '';
		if (places) {
			const n = placesFor(amount, c.target, c.learners);
			const groups = Math.floor(amount / c.target);
			if (groups >= 1 && amount % c.target === 0) return groups === 1 ? `a whole group day: ${c.learners} young people out for the day` : `${groups} whole group days: ${n} places`;
			return n === 1 ? "one young person's place, with some towards the next" : `${n} places for young people`;
		}
		const perLearner = amount / c.learners;
		if (amount >= c.target) return amount === c.target ? 'fully funds a whole cohort: free for every family' : `fully funds a whole cohort, with ${money(amount - c.target)} towards the next`;
		if (amount === c.target / 2) return 'funds half of a whole cohort';
		if (amount === c.fullPrice) return 'the same as funding one complete learner place';
		return `lowers the price by ${money(perLearner)} for every learner`;
	}

	const enquiry = (message: string) => `/contact?subject=sponsorship&message=${encodeURIComponent(message)}#contact-form`;
	const fundHref = $derived(enquiry(`Hello, I'd like to help fund ${funding.name}. Please send me more information.`));
	const inKindHref = $derived(enquiry(`Hello, I'd like to offer materials, equipment or professional expertise for ${funding.name}.`));
</script>

{#if c}
	<section id="sponsor" aria-labelledby="sponsor-heading" class="scroll-mt-28 rounded-2xl bg-brand-orange/10 border border-brand-orange/30 p-6 md:p-8">
		<h2 id="sponsor-heading" class="text-2xl md:text-3xl font-bold text-white mb-3">Become a sponsor</h2>
		<p class="text-gray-300 text-lg leading-relaxed max-w-3xl mb-6">
			{#if places}
				Every place is paid for by sponsorship, so it's free for schools. Here's what different amounts could fund.
			{:else}
				Every contribution is shared equally between all {c.learners} learners in the cohort. Here's what different amounts could do.
			{/if}
		</p>

		<div class="grid lg:grid-cols-2 gap-8">
			<div>
				<ul class="divide-y divide-stone-700/60 rounded-xl bg-black/30 border border-stone-700/50">
					{#each amounts as amount, i}
						<li class="items-baseline gap-4 px-5 py-3 {folded(i, 3, allAmounts, 'md', 'flex') || 'flex'}">
							<span class="w-20 flex-shrink-0 text-xl font-bold text-brand-orange">{money(amount)}</span>
							<span class="text-gray-200">{explain(amount)}</span>
						</li>
					{/each}
				</ul>
				{#if amounts.length > 3}<ShowAll bind:open={allAmounts} total={amounts.length} noun="amounts" class="mt-3" />{/if}
				<p class="text-gray-300 text-sm mt-3">
					{#if places}
						Based on {money(c.target)} for a group of {c.learners}. Money towards a part-funded place rolls on until the place is fully paid for.
					{:else}
						Based on a {money(c.target)} cohort with no funding yet. If a contribution is more than a cohort still needs, eligible surplus funding supports the next cohort.
					{/if}
				</p>
			</div>

			<div>
				<h3 class="text-xl font-bold text-white mb-4">What your business gets</h3>
				<ul class="space-y-3 mb-6">
					{#each benefits as b}
						<li class="flex items-start gap-3 text-gray-300">
							<svg class="w-5 h-5 text-brand-orange flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
							<span>{b}</span>
						</li>
					{/each}
				</ul>
				<p class="text-gray-300 mb-6">
					<strong class="text-white">Not a cash gift?</strong> We'd also love to hear from businesses who can donate {inKind}, or share professional expertise with learners.
				</p>
				<div class="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
					<a href={fundHref} class="inline-flex text-center justify-center items-center px-6 py-3 bg-brand-orange hover:bg-brand-orange-dark text-black font-semibold rounded-lg transition-colors duration-200">
						Talk to us about sponsoring
					</a>
					<a href={inKindHref} class="inline-flex text-center justify-center items-center px-6 py-3 border border-stone-500 hover:border-brand-orange text-white font-semibold rounded-lg transition-colors duration-200">
						Offer materials or expertise
					</a>
				</div>
			</div>
		</div>
	</section>
{/if}
