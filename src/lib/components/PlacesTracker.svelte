<script lang="ts">
	// Hive Unlocked funding card for a free-to-attend programme (funding model "places", e.g. Outdoor Resilience):
	// how many places sponsorship has paid for, each group's progress, and a "what would a sponsorship fund?" slider.
	// Figures come from src/lib/content/funding.json (CMS: Hive Unlocked funding) via $lib/funding.
	import { fundingContent, money, placesFor, type ProgrammeFunding } from '$lib/funding';

	interface Props {
		funding: ProgrammeFunding;
		/** Where "Help fund more places" goes, e.g. #sponsor */
		sponsorHref: string;
		/** Where schools nominate students (contact form) */
		nominateHref: string;
		/** Who can take part, e.g. "Each school can nominate up to 2 students in Years 5 to 11." */
		whoText: string;
	}

	let { funding, sponsorHref, nominateHref, whoText }: Props = $props();

	const c = $derived(funding.active);
	const groups = $derived(funding.cohorts.filter((g) => g.approved && (g.secured > 0 || g === c)));

	// Slider: a pretend sponsorship, to show how many places it would add. Nothing is saved.
	const step = 50;
	const sliderMax = 2000;
	let pretend = $state(500);
	const extraPlaces = $derived(
		c ? placesFor(funding.totalReceived + pretend, c.target, c.learners) - funding.placesFunded : 0
	);
</script>

{#if c}
	<div class="rounded-2xl bg-stone-900 border border-stone-700/60 overflow-hidden">
		<div class="p-6 md:p-8">
			<p class="text-brand-orange text-sm font-semibold uppercase tracking-wider mb-2">Hive Unlocked · {funding.name}</p>
			<h2 id="funding" class="scroll-mt-28 text-2xl md:text-3xl font-bold text-white mb-2">{fundingContent.heading}</h2>
			<p class="text-gray-300 mb-6">{funding.intro || fundingContent.intro}</p>

			<p class="rounded-xl bg-green-500/15 border border-green-400/50 text-green-300 font-bold text-xl md:text-2xl text-center px-4 py-4 mb-6">
				Free for schools
			</p>

			<!-- The figures scale with the screen, so a larger total (e.g. £12,500) still fits its half on a small phone -->
			<div class="grid grid-cols-2 gap-4 mb-6">
				<div>
					<p class="text-[clamp(1.5rem,7.5vw,2.25rem)] md:text-5xl font-bold text-green-300">{funding.placesFunded}</p>
					<p class="text-gray-300">funded places so far</p>
				</div>
				<div>
					<p class="text-[clamp(1.5rem,7.5vw,2.25rem)] md:text-5xl font-bold text-white">{money(funding.totalReceived)}</p>
					<p class="text-gray-300">raised by our Hive Heroes</p>
				</div>
			</div>

			<ul class="space-y-4 border-t border-stone-700/60 pt-5" aria-label="Groups">
				{#each groups as g}
					{@const places = placesFor(g.secured, g.target, g.learners)}
					<li>
						<div class="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 mb-1.5">
							<span class="text-white font-semibold">{g.name}{#if g.dates}{` · ${g.dates}`}{/if}</span>
							<span class="text-sm {g.fullyFunded ? 'text-green-300 font-semibold' : 'text-gray-300'}">
								{#if g.fullyFunded}Fully funded · {g.learners} places{:else}{places} of {g.learners} places funded · {money(g.secured)} of {money(g.target)}{/if}
							</span>
						</div>
						<div
							class="h-2.5 rounded-full bg-stone-700 overflow-hidden"
							role="progressbar"
							aria-label="{g.name} funding"
							aria-valuemin={0}
							aria-valuemax={g.target}
							aria-valuenow={g.secured}
							aria-valuetext="{places} of {g.learners} places funded ({g.percent}%)"
						>
							<div class="h-full rounded-full {g.fullyFunded ? 'bg-green-400' : 'bg-brand-orange'}" style="width: {g.percent}%"></div>
						</div>
					</li>
				{/each}
			</ul>

			<p class="text-white text-lg mt-6">{whoText}</p>
			<p class="text-gray-300 text-sm mt-2">
				A place costs about {money(Math.round(funding.placeCost))}, and {money(c.target)} takes a whole group of {c.learners} out for the day.
			</p>

			<div class="grid sm:grid-cols-2 gap-3 mt-6">
				<a href={nominateHref} class="inline-flex text-center justify-center items-center px-6 py-3.5 bg-brand-orange hover:bg-brand-orange-dark text-black font-semibold rounded-lg transition-colors duration-200">
					Nominate students
				</a>
				<a href={sponsorHref} class="inline-flex text-center justify-center items-center px-6 py-3.5 border border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-black font-semibold rounded-lg transition-colors duration-200">
					Help fund more places
				</a>
			</div>

			<div class="border-t border-stone-700/60 mt-6 pt-5">
				<label for="pretend-{funding.id}" class="block text-gray-300 text-sm mb-3">
					Try it: move the slider to see how many more places a sponsorship would fund.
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
					A <strong class="text-brand-orange">{money(pretend)}</strong> sponsorship would fund
					{#if extraPlaces > 0}
						<strong class="text-brand-orange">{extraPlaces} more {extraPlaces === 1 ? 'place' : 'places'}</strong>.
					{:else}
						part of the next place.
					{/if}
				</p>
			</div>
		</div>

		<div class="bg-black/40 border-t border-stone-700/60 px-6 md:px-8 py-4">
			<p class="text-gray-300 text-sm">We only offer places that sponsorship has already paid for. When a group is fully funded, extra sponsorship rolls on to the next group.</p>
		</div>
	</div>
{/if}
