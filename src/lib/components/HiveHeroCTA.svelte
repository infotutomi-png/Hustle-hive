<script lang="ts">
	// "Become a Hive Hero" box for the homepage: points businesses and individuals to sponsorship
	// and the people who already support us. "Become a Hive Hero" is the small label; the headline says why.
	// An orange border, faint honeycomb and glow mark Hive Heroes out as its own initiative.
	// data-book-bar="hide": the phone "Book a course" button steps aside here, so this box's button stands alone.
	import { SPONSORS_URL } from '$lib/links';
	import { SUPPORTERS_URL } from '$lib/supporters';
	import Honeycomb from '$lib/components/Honeycomb.svelte';
</script>

<section aria-labelledby="hive-hero-home" data-book-bar="hide" class="py-4 md:py-10 bg-black">
	<div class="max-w-4xl mx-auto px-5">
		<div class="relative overflow-hidden rounded-2xl bg-stone-900 border border-brand-orange/50 p-5 md:p-10">
			<!-- Honeycomb strongest in the top-right corner, fading out before it reaches the text -->
			<div class="honeycomb absolute inset-0" aria-hidden="true">
				<Honeycomb id="hive-hero-honeycomb" />
			</div>
			<div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(247,147,30,0.14),transparent_60%)]" aria-hidden="true"></div>

			<div class="relative">
				<p class="inline-flex items-center gap-1.5 rounded-full bg-brand-orange/15 border border-brand-orange/40 px-3 py-1 mb-3 md:mb-4 text-brand-orange font-bold uppercase tracking-wider text-sm">
					<svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
						<path d="M12 2l8.66 5v10L12 22l-8.66-5V7z" />
					</svg>
					Become a Hive Hero
				</p>
				<h2 id="hive-hero-home" class="text-[1.85rem] md:text-[2.75rem] font-bold text-white leading-tight text-balance mb-3 md:mb-4">
					Help us make learning accessible to everyone.
				</h2>
				<p class="text-gray-200 md:text-lg leading-relaxed mb-5 md:mb-7 max-w-2xl">
					Your support can reduce the cost of our programmes and create opportunities for young people who might otherwise miss out.
				</p>
				<div class="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
					<a href={SPONSORS_URL} class="inline-flex justify-center items-center px-3 sm:px-6 py-3.5 bg-brand-orange hover:bg-brand-orange-dark text-black text-[0.9375rem] sm:text-base font-semibold rounded-lg transition-colors duration-200">
						Explore sponsorship opportunities
					</a>
					<a href={SUPPORTERS_URL} class="text-center text-brand-orange font-medium hover:underline">
						Meet our Hive Heroes <span aria-hidden="true">&rarr;</span>
					</a>
				</div>
			</div>
		</div>
	</div>
</section>

<style>
	.honeycomb {
		opacity: 0.16;
		-webkit-mask-image: radial-gradient(ellipse 70% 90% at top right, black 15%, transparent 75%);
		mask-image: radial-gradient(ellipse 70% 90% at top right, black 15%, transparent 75%);
	}
</style>
