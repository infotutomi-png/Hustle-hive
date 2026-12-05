<script lang="ts">
	// Hive Unlocked funding card for one programme: progress, the current estimated price per learner,
	// a "what would a sponsorship do?" slider, and earlier/later cohorts. Figures come from
	// src/lib/content/funding.json (CMS: Hive Unlocked funding) via $lib/funding.
	import { fundingContent, money, type ProgrammeFunding } from '$lib/funding';

	interface Props {
		funding: ProgrammeFunding;
		/** Where "Help fund this programme" goes, e.g. #sponsor */
		sponsorHref: string;
		/** Register interest link (contact form) */
		interestHref: string;
	}

	let { funding, sponsorHref, interestHref }: Props = $props();

	const c = $derived(funding.active);

	// Slider: a pretend sponsorship, to show what it would do to the price. Nothing is saved.
	const step = 50;
	const sliderMax = $derived(c ? Math.max(step, Math.ceil(c.remaining / step) * step) : step);
	let pretend = $state(0);
	$effect(() => {
		// Start part-way along, so the effect is visible straight away
		pretend = Math.min(sliderMax, Math.max(step, Math.round(sliderMax / 2 / step) * step));
	});
	const counted = $derived(c ? Math.min(pretend, c.remaining) : 0);
	const pretendPercent = $derived(c && c.target ? Math.min(100 - c.percent, (counted / c.target) * 100) : 0);
	const pretendPrice = $derived(c ? Math.max(0, Math.round(((c.remaining - counted) / c.learners) * 100) / 100) : 0);
	const pretendExtra = $derived(Math.max(0, pretend - counted));

	const canBook = $derived(!!c?.bookingUrl && c.priceConfirmed);
</script>

{#if c}
	<div class="rounded-2xl bg-stone-900 border border-stone-700/60 overflow-hidden">
		<div class="p-6 md:p-8">
			<p class="text-brand-orange text-sm font-semibold uppercase tracking-wider mb-2">
				Hive Unlocked · {funding.name} · {c.name}{#if c.dates}{` · ${c.dates}`}{/if}
			</p>
			<h2 id="funding" class="scroll-mt-28 text-2xl md:text-3xl font-bold text-white mb-2">{fundingContent.heading}</h2>
			<p class="text-gray-300 mb-6">{fundingContent.intro}</p>

			{#if c.fullyFunded}
				<p class="rounded-xl bg-green-500/15 border border-green-400/50 text-green-300 font-bold text-xl md:text-2xl text-center px-4 py-4 mb-6">
					Fully funded: free for families
				</p>
			{/if}

			<div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-3">
				<p class="text-3xl md:text-4xl font-bold {c.fullyFunded ? 'text-green-300' : 'text-brand-orange'}">{money(c.secured)}</p>
				<p class="text-gray-300">of {money(c.target)} funded</p>
			</div>
			<div
				class="relative h-3 rounded-full bg-stone-700 overflow-hidden"
				role="progressbar"
				aria-label="{funding.name} {c.name} funding"
				aria-valuemin={0}
				aria-valuemax={c.target}
				aria-valuenow={c.secured}
				aria-valuetext="{money(c.secured)} of {money(c.target)} funded ({c.percent}%)"
			>
				<div class="absolute inset-y-0 left-0 rounded-full {c.fullyFunded ? 'bg-green-400' : 'bg-brand-orange'}" style="width: {c.percent}%"></div>
				{#if !c.fullyFunded && pretendPercent > 0}
					<div class="absolute inset-y-0 bg-brand-orange/35 transition-all duration-200" style="left: {c.percent}%; width: {pretendPercent}%" aria-hidden="true"></div>
				{/if}
			</div>
			<p class="text-sm text-gray-300 mt-2">{c.percent}% funded · {c.learners} learners · {funding.weeks} weeks</p>

			<div class="grid grid-cols-2 gap-4 border-t border-stone-700/60 mt-6 pt-6">
				<div>
					<p class="text-gray-300 text-sm mb-1">Full programme price</p>
					<p class="text-2xl md:text-3xl font-bold text-gray-300 {c.saving > 0 ? 'line-through decoration-2' : ''}">{money(c.fullPrice)}</p>
				</div>
				<div>
					<p class="text-gray-300 text-sm mb-1">{c.priceConfirmed ? 'Confirmed price' : 'Current estimated price'}</p>
					<p class="text-2xl md:text-3xl font-bold {c.price === 0 ? 'text-green-300' : 'text-brand-orange'}">{c.price === 0 ? 'Free' : money(c.price)}</p>
				</div>
			</div>

			<p class="text-white text-lg mt-5">
				{#if c.price === 0}
					Thanks to our Hive Heroes, this cohort is free for every family.
				{:else if c.saving > 0}
					Thanks to our Hive Heroes, every family could save {money(c.saving)} on this {funding.weeks}-week programme. That's about {money(c.weekly)} a week.
				{:else}
					Every pound a business gives lowers the price for all {c.learners} families, equally.
				{/if}
			</p>
			{#if !c.priceConfirmed && c.price > 0}
				<p class="text-gray-300 text-sm mt-2">The price may fall further as sponsorship comes in. We'll confirm the final price before anyone books.</p>
			{/if}

			<div class="grid sm:grid-cols-2 gap-3 mt-6">
				{#if !c.fullyFunded}
					<a href={sponsorHref} class="inline-flex text-center justify-center items-center px-6 py-3.5 bg-brand-orange hover:bg-brand-orange-dark text-black font-semibold rounded-lg transition-colors duration-200">
						Help fund this programme
					</a>
				{/if}
				{#if canBook}
					<a href={c.bookingUrl} target="_blank" rel="noopener noreferrer" class="inline-flex text-center justify-center items-center px-6 py-3.5 border border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-black font-semibold rounded-lg transition-colors duration-200 {c.fullyFunded ? 'sm:col-span-2' : ''}">
						Book a place<span class="sr-only"> (opens in a new tab)</span>
					</a>
				{:else}
					<a href={interestHref} class="inline-flex text-center justify-center items-center px-6 py-3.5 border border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-black font-semibold rounded-lg transition-colors duration-200 {c.fullyFunded ? 'sm:col-span-2' : ''}">
						Register your interest
					</a>
				{/if}
			</div>

			{#if !c.fullyFunded}
				<div class="border-t border-stone-700/60 mt-6 pt-5">
					<label for="pretend-{funding.id}" class="block text-gray-300 text-sm mb-3">
						Try it: move the slider to see what a sponsorship would do to the price.
					</label>
					<input
						id="pretend-{funding.id}"
						type="range"
						min={step}
						max={sliderMax}
						{step}
						bind:value={pretend}
						class="w-full accent-[var(--color-brand-orange)] h-8 -my-3 cursor-pointer"
						aria-describedby="pretend-result-{funding.id}"
					/>
					<p id="pretend-result-{funding.id}" class="text-white mt-3" aria-live="polite">
						A <strong class="text-brand-orange">{money(pretend)}</strong> sponsorship would bring every family's price down to
						<strong class="text-brand-orange">{pretendPrice === 0 ? 'free' : money(pretendPrice)}</strong>.
						{#if pretendExtra > 0}
							The extra {money(pretendExtra)} would go towards the next cohort.
						{/if}
					</p>
				</div>
			{/if}
		</div>

		{#if funding.funded.length || funding.upcoming.length || funding.heldForFuture > 0}
			<div class="bg-black/40 border-t border-stone-700/60 px-6 md:px-8 py-5">
				<ul class="space-y-2 text-sm">
					{#each funding.funded as f}
						<li class="flex flex-wrap justify-between gap-2">
							<span class="text-white font-semibold">{f.name}{#if f.dates}{` · ${f.dates}`}{/if}</span>
							<span class="text-green-300 font-semibold">{money(f.target)} raised · fully funded</span>
						</li>
					{/each}
					{#each funding.upcoming as u}
						<li class="flex flex-wrap justify-between gap-2">
							<span class="text-white font-semibold">{u.name}</span>
							{#if u.approved && u.secured > 0}
								<span class="text-gray-300">{money(u.secured)} raised · {u.percent}% funded</span>
							{:else}
								<span class="text-gray-300">Future funding opportunity</span>
							{/if}
						</li>
					{/each}
					{#if funding.heldForFuture > 0}
						<li class="text-gray-300">{money(funding.heldForFuture)} held for a future cohort</li>
					{/if}
				</ul>
				<p class="text-gray-300 text-sm mt-3">When a cohort is fully funded, eligible extra sponsorship rolls on to the next cohort.</p>
			</div>
		{/if}
	</div>
{/if}
