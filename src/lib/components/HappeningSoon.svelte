<script lang="ts">
	// "Happening soon" section for the homepage.
	// Edit the cards in src/lib/content/happening-soon.json (or in the CMS).
	// Cards hide automatically after their end date; the section hides when none are left.
	import content from '$lib/content/happening-soon.json';
	import { activeCards } from '$lib/happening-soon';
	import { isExternal } from '$lib/links';

	const cards = activeCards();

	// Desktop: one tidy row (two cards share it, three or four sit side by side). Phones: a swipeable row.
	const gridClass =
		cards.length === 1
			? 'md:grid-cols-1 md:max-w-3xl md:mx-auto'
			: cards.length === 2
				? 'md:grid-cols-2'
				: cards.length === 3
					? 'md:grid-cols-3'
					: cards.length === 4
						? 'md:grid-cols-2 lg:grid-cols-4'
						: 'md:grid-cols-2 lg:grid-cols-3';
	// On phones each card takes most of the screen width, so the next one peeks in to show there's more
	const cardWidth = cards.length === 1 ? 'w-full' : 'w-[82%] sm:w-[60%]';
</script>

{#if cards.length}
<section id="happening-soon" class="relative pt-10 pb-16 md:pt-12 overflow-hidden scroll-mt-24">
	<div class="absolute inset-0 bg-gradient-to-b from-black via-stone-950 to-black">
		<div class="absolute inset-0 opacity-10" style="background-image: url('/images/honeycomb-pattern.svg'); background-size: 60px 60px;"></div>
		<div class="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black to-transparent"></div>
		<div class="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent"></div>
	</div>

	<div class="relative z-10 max-w-6xl mx-auto px-4">
		<h2 class="text-4xl md:text-5xl font-bold text-white text-center mb-8 md:mb-10">
			{content.heading}
		</h2>

			<ul class="flex md:grid gap-4 lg:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0 pb-2 md:pb-0 [scrollbar-width:none] {gridClass}" aria-label={content.heading}>
				{#each cards as card}
					{@const external = isExternal(card.buttonHref)}
					<li class="snap-start flex-shrink-0 {cardWidth} md:w-auto">
						<article class="rounded-2xl overflow-hidden bg-stone-900/50 border border-stone-700/50 flex flex-col h-full hover:border-brand-orange/50 transition-colors duration-200">
							<!-- Image (branded placeholder until one is set) -->
							<div class="relative h-40 md:h-44 overflow-hidden bg-stone-900">
								{#if card.image}
									<img src={card.image} alt={card.imageAlt} width="1200" height="800" loading="lazy" class="w-full h-full object-cover" />
								{:else}
									<div class="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-stone-800 via-stone-900 to-black">
										<div class="absolute inset-0 opacity-20" style="background-image: url('/images/honeycomb-pattern.svg'); background-size: 60px 60px;"></div>
										<img src="/images/hustlehive-logo-160.webp" alt="" width="146" height="160" class="relative h-16 w-auto opacity-60" />
									</div>
								{/if}
								<span class="absolute top-3 left-3 px-3 py-1 bg-brand-orange text-black text-xs font-bold rounded-full">
									{card.tagline}
								</span>
							</div>

							<div class="p-5 bg-gradient-to-b from-stone-800/80 to-stone-900/90 flex-1 flex flex-col">
								<h3 class="text-xl font-bold uppercase tracking-wide text-brand-orange mb-2 leading-tight">
									{card.title}
								</h3>
								<p class="text-gray-300 mb-4 line-clamp-3">
									{card.text}
								</p>

								{#if card.details.length}
									<!-- The first two details keep cards short; the rest are on the programme page -->
									<ul class="flex flex-wrap gap-1.5 mb-5">
										{#each card.details.slice(0, 2) as detail}
											<li class="px-2.5 py-1 rounded-md bg-stone-700/50 border border-stone-600/50 text-white text-xs font-medium">
												{detail}
											</li>
										{/each}
									</ul>
								{/if}

								<a
									href={card.buttonHref}
									target={external ? '_blank' : undefined}
									rel={external ? 'noopener noreferrer' : undefined}
									class="mt-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-brand-orange hover:bg-brand-orange-dark text-black font-semibold rounded-lg transition-colors duration-200 w-full"
								>
									{card.buttonLabel}
									<span class="sr-only">: {card.title}</span>
									{#if external}
										<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
											<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
										</svg>
									{:else}
										<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
											<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
										</svg>
									{/if}
								</a>
							</div>
						</article>
					</li>
				{/each}
			</ul>
			{#if cards.length > 1}
				<p class="md:hidden text-sm text-gray-400 text-center mt-3" aria-hidden="true">Swipe to see more &rarr;</p>
			{/if}

			<p class="text-center mt-8">
				<a href="/community#programmes" class="inline-flex items-center gap-2 text-brand-orange font-semibold hover:underline">
					See all programmes <span aria-hidden="true">&rarr;</span>
				</a>
			</p>
	</div>
</section>
{/if}
