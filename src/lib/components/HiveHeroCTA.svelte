<script lang="ts">
	// "Become a Hive Hero" box for the homepage: points businesses and individuals to sponsorship
	// and the people who already support us. "Become a Hive Hero" is the small label; the headline says why.
	import { SPONSORS_URL } from '$lib/links';
	import { SUPPORTERS_URL } from '$lib/supporters';
</script>

<section aria-labelledby="hive-hero-home" class="py-4 md:py-10 bg-black">
	<div class="max-w-4xl mx-auto px-5">
		<div class="rounded-2xl bg-stone-900 border border-stone-700/60 p-5 md:p-10">
			<p class="text-brand-orange font-semibold uppercase tracking-wide text-sm mb-2">Become a Hive Hero</p>
			<h2 id="hive-hero-home" class="text-[1.7rem] md:text-4xl font-bold text-white leading-tight text-balance mb-3">
				Help us make learning accessible to everyone.
			</h2>
			<p class="text-gray-200 leading-relaxed mb-5 md:mb-7 max-w-2xl">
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
</section>
