<script lang="ts">
	// "Happening soon" section for the homepage.
	// Edit the cards in src/lib/content/happening-soon.json (or in the CMS).
	// Cards hide automatically after their end date; the section hides when none are left.
	// Phones: a 2 × 2 grid of short cards (title, the tagline and a link), so every card shows without swiping.
	// Bigger screens: one row with a short description and two details.
	// The whole card is tappable (the link stretches over it). It's a text link rather than an orange
	// button so the page's main buttons stand out.
	import content from '$lib/content/happening-soon.json';
	import { activeCards } from '$lib/happening-soon';
	import { isExternal } from '$lib/links';
	import { breakAfterSlashes, mentionsDate } from '$lib/text';

	const cards = activeCards();

	const gridClass =
		cards.length === 1
			? 'grid-cols-1 md:max-w-3xl md:mx-auto'
			: cards.length === 2
				? 'grid-cols-2'
				: cards.length === 3
					? 'grid-cols-2 md:grid-cols-3'
					: cards.length === 4
						? 'grid-cols-2 lg:grid-cols-4'
						: 'grid-cols-2 lg:grid-cols-3';
</script>

{#if cards.length}
<section id="happening-soon" data-track="happening-soon" class="relative py-6 md:pt-12 md:pb-16 overflow-hidden scroll-mt-24">
	<div class="absolute inset-0 bg-gradient-to-b from-black via-stone-950 to-black">
		<div class="absolute inset-0 opacity-10" style="background-image: url('/images/honeycomb-pattern.svg'); background-size: 60px 60px;"></div>
		<div class="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black to-transparent"></div>
		<div class="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent"></div>
	</div>

	<div class="relative z-10 max-w-6xl mx-auto px-5">
		<div class="mb-6 md:mb-10 md:text-center">
			<h2 class="section-heading-bar md:before:hidden text-[clamp(1.5rem,8vw,1.875rem)] md:text-5xl font-bold text-white">
				{content.heading}
			</h2>
			<p class="text-gray-200 mt-2 md:mt-3 md:text-lg text-pretty">Upcoming programmes, workshops and opportunities at Hustle Hive.</p>
		</div>

		<!-- Each card is a subgrid of its row (photo, title, status/description, details, link), so neighbouring cards'
		     titles, status lines and links line up even when one title wraps onto more lines -->
		<ul class="grid gap-3 md:gap-4 lg:gap-5 {gridClass}" aria-label={content.heading}>
			{#each cards as card}
				{@const external = isExternal(card.buttonHref)}
				<li class="grid grid-rows-subgrid row-span-5 gap-y-0">
					<article class="group relative row-span-5 grid grid-rows-subgrid gap-y-0 rounded-2xl overflow-hidden bg-stone-900/50 border border-stone-700/50 hover:border-brand-orange/60 has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-brand-orange transition-colors duration-200">
						<!-- Photo: the same shape on every card (4:3 on phones, 3:2 on bigger screens); branded placeholder until one is set -->
						<div class="relative aspect-[4/3] md:aspect-[3/2] overflow-hidden bg-stone-900">
							{#if card.image}
								<img src={card.image} alt={card.imageAlt} width="1200" height="800" loading="lazy" class="absolute inset-0 w-full h-full object-cover" />
							{:else}
								<div class="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-stone-800 via-stone-900 to-black">
									<div class="absolute inset-0 opacity-20" style="background-image: url('/images/honeycomb-pattern.svg'); background-size: 60px 60px;"></div>
									<img src="/images/hustlehive-logo-160.webp" alt="" width="146" height="160" class="relative h-12 md:h-16 w-auto opacity-60" />
								</div>
							{/if}
							<span class="hidden md:inline-block absolute top-3 left-3 px-3 py-1 bg-brand-orange text-black text-sm font-bold rounded-full">
								{card.tagline}
							</span>
						</div>

						<div class="row-span-4 grid grid-rows-subgrid gap-y-0 p-3 md:p-5 bg-gradient-to-b from-stone-800/80 to-stone-900/90">
							<!-- Long titles wrap (a very long word hyphenates, and "ECO//FUTURE" wraps after its slashes, on the narrowest phones) rather than being cut off -->
							<h3 class="row-start-1 text-base sm:text-lg md:text-xl font-bold md:uppercase md:tracking-wide text-white md:text-brand-orange leading-tight text-balance hyphens-auto [overflow-wrap:anywhere] mb-1 md:mb-2">
								{breakAfterSlashes(card.title)}
							</h3>

							<!-- Phones: the status line (calendar icon only when it's actually a date) -->
							<p class="row-start-2 md:hidden flex items-start gap-1.5 text-gray-300 text-sm leading-snug text-balance mb-3">
								{#if mentionsDate(card.tagline)}
									<svg class="w-4 h-4 mt-px text-brand-orange flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
										<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
									</svg>
								{/if}
								{card.tagline}
							</p>

							<!-- Bigger screens: a short description and the first two details -->
							<!-- md:line-clamp-3 (not md:block) so the three-line limit isn't overridden -->
							<p class="row-start-2 hidden md:line-clamp-3 text-gray-300 mb-4">
								{card.text}
							</p>
							{#if card.details.length}
								<ul class="row-start-3 hidden md:flex flex-wrap content-start gap-2 mb-5">
									{#each card.details.slice(0, 2) as detail}
										<li class="px-3 py-1 rounded-md bg-stone-700/50 border border-stone-600/50 text-white text-sm font-medium">
											{detail}
										</li>
									{/each}
								</ul>
							{/if}

							<!-- Link in the bottom row of the card, under a divider, with its arrow at the right edge. The row is
							     shared across the cards in a line, so the dividers line up even if one label wraps.
							     It stretches over the whole card, so the card is one big tap target. -->
							<a
								href={card.buttonHref}
								target={external ? '_blank' : undefined}
								rel={external ? 'noopener noreferrer' : undefined}
								class="row-start-4 flex items-start justify-between gap-2 pt-3 border-t border-stone-700/60 text-brand-orange text-[0.9375rem] md:text-base font-semibold focus-visible:outline-none after:absolute after:inset-0 after:content-['']"
							>
								<span class="text-balance underline-offset-4 group-hover:underline">{card.buttonLabel}<span class="sr-only">: {card.title}{external ? ' (opens in a new tab)' : ''}</span></span>
								{#if external}
									<svg class="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
								{:else}
									<svg class="w-4 h-4 flex-shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
								{/if}
							</a>
						</div>
					</article>
				</li>
			{/each}
		</ul>

		<p class="mt-6 md:mt-8 md:text-center">
			<a href="/community#programmes" class="inline-flex items-center gap-2 text-brand-orange font-semibold hover:underline">
				See all programmes <span aria-hidden="true">&rarr;</span>
			</a>
		</p>
	</div>
</section>
{/if}
