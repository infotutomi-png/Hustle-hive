<script lang="ts">
	import home from '$lib/content/home.json';
	import { activeCards } from '$lib/happening-soon';
	import { contactHref } from '$lib/links';
	import TrustStrip from '$lib/components/TrustStrip.svelte';
	import Honeycomb from '$lib/components/Honeycomb.svelte';
	import { noOrphan, splitLastWord } from '$lib/text';

	const hero = home.hero;
	// The last word of the second headline line (e.g. "Futures.") is shown in brand orange
	const line2Words = hero.headingLine2.trim().split(/\s+/);
	const line2Last = line2Words.pop() ?? '';
	const line2Start = line2Words.join(' ');
	// "Book a course" lives in the header on every page, so the hero only adds a small "See what's on" link.
	// "See what's on" scrolls to Happening Soon, so hide it when that section has no cards left
	const showButton = !hero.buttonHref.startsWith('#happening-soon') || activeCards().length > 0;
</script>

<!-- Compact hero so the top of the Happening Soon cards shows on a typical laptop screen -->
<section class="relative overflow-hidden bg-black pt-28 pb-6 md:pt-36 md:pb-12">
	<!-- Subtle orange honeycomb (inline SVG), fading out towards the edges -->
	<div class="honeycomb absolute inset-0" aria-hidden="true">
		<Honeycomb id="hero-honeycomb" />
	</div>
	<!-- Soft orange glow behind the headline -->
	<div class="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(247,147,30,0.10),transparent_60%)]" aria-hidden="true"></div>

	<!-- Content -->
	<!-- Left-aligned on phones (reads like an app), centred on bigger screens -->
	<div class="relative z-10 text-left md:text-center px-5 max-w-4xl mx-auto">
		<h1 class="text-[clamp(2.25rem,12.4vw,2.75rem)] md:text-5xl font-bold text-white mb-5 md:mb-6 leading-[1.05] md:leading-tight">
			<span class="block text-balance">{hero.headingLine1}</span>
			<span class="block text-balance">{line2Start} <span class="text-brand-orange">{line2Last}</span></span>
		</h1>

		<p class="text-base md:text-xl text-gray-200 mb-6 md:mb-8 max-w-2xl md:mx-auto leading-normal md:leading-relaxed text-pretty">
			{noOrphan(hero.subheading)}
		</p>

		<!-- Two pathways: which part of Hustle Hive are you here for? -->
		<!-- Phones: two compact buttons side by side. Bigger screens: cards with a short description. -->
		<!-- Each card is a subgrid of the row, so the two cards' titles, labels, text and "Explore" links
		     line up with each other even when one title wraps onto more lines than the other -->
		<div class="grid grid-cols-2 gap-x-3 sm:gap-x-4 max-w-3xl mx-auto mb-6 text-left">
			{#each hero.pathways as pathway, i}
				<!-- Phones: the arrow follows the last word of the title, so it never sits on a line by itself -->
				{@const title = splitLastWord(pathway.title)}
				<!-- Icon and "who it's for" label on top, so the title gets the full width and stays on one line -->
				<a
					href={pathway.href}
					class="group grid grid-rows-subgrid row-span-2 sm:row-span-4 content-start rounded-2xl {i === 0 ? 'bg-brand-orange sm:bg-stone-900/80 border-brand-orange sm:border-stone-700' : 'bg-stone-900/80 border-brand-orange sm:border-stone-700'} border-2 hover:border-brand-orange p-3 sm:p-5 md:p-6 transition-colors duration-200"
				>
					<span class="hidden sm:flex items-center gap-3 mb-2 sm:mb-3">
						<span class="w-10 h-10 md:w-11 md:h-11 rounded-full bg-brand-orange/20 flex items-center justify-center flex-shrink-0" aria-hidden="true">
						<svg class="w-5 h-5 md:w-6 md:h-6 text-brand-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							{#if pathway.icon === 'graduation'}
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l9-5-9-5-9 5 9 5z" />
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
							{:else}
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
							{/if}
						</svg>
						</span>
						{#if pathway.audience}
							<span class="text-xs md:text-sm font-bold uppercase tracking-wider text-brand-orange">{pathway.audience}</span>
						{/if}
					</span>
					<!-- On phones the arrow follows the title's last word (keeps the cards short); bigger screens get an "Explore" line -->
					<span class="block text-[1.05rem] sm:text-2xl md:text-[1.7rem] leading-tight font-bold text-balance {i === 0 ? 'text-black sm:text-white' : 'text-white'} sm:group-hover:text-brand-orange transition-colors duration-200">
						{title.start}
						<span class="whitespace-nowrap">{title.last}<svg class="sm:hidden inline-block align-[-0.2em] w-[1.1em] h-[1.1em] ml-0.5 {i === 0 ? 'text-black' : 'text-brand-orange'}" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7" /></svg></span>
					</span>
					<!-- Phones: who it's for, under the title (bigger screens show it above, with the icon) -->
					{#if pathway.audience}
						<span class="sm:hidden mt-1 text-[0.8125rem] leading-snug font-medium text-balance {i === 0 ? 'text-black/80' : 'text-gray-300'}">{pathway.audience}</span>
					{/if}
					<span class="hidden sm:block text-gray-300 text-[0.95rem] md:text-base leading-relaxed mt-2 mb-4">{pathway.text}</span>
					<span class="hidden sm:inline-flex self-end items-center gap-2 text-brand-orange font-semibold" aria-hidden="true">
						Explore
						<svg class="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
						</svg>
					</span>
				</a>
			{/each}
		</div>

		<!-- Quick route for schools straight to a referral, and a gentle nudge down the page -->
		<p class="text-gray-200 text-[0.9375rem] sm:text-base">
			School or local authority?
			<a href={contactHref('school-referral')} class="text-brand-orange font-semibold hover:underline whitespace-nowrap">Make a referral <span aria-hidden="true">&rarr;</span></a>
		</p>
		{#if showButton}
			<a href={hero.buttonHref} class="hidden md:inline-flex items-center gap-2 mt-5 text-white font-semibold hover:text-brand-orange transition-colors duration-200">
				{hero.buttonLabel}
				<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
				</svg>
			</a>
		{/if}

		<TrustStrip class="mt-6 md:mt-8" />
	</div>
</section>

<style>
	/* Keep the pattern faint and fade it out towards the edges so it never competes with the text */
	.honeycomb {
		opacity: 0.22;
		-webkit-mask-image: radial-gradient(ellipse 75% 80% at center, black 30%, transparent 85%);
		mask-image: radial-gradient(ellipse 75% 80% at center, black 30%, transparent 85%);
	}
</style>
