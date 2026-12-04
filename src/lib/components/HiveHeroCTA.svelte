<script lang="ts">
	// "Become a Hive Hero" box for the homepage: points businesses and individuals to sponsorship
	// and the people who already support us.
	import { SPONSORS_URL } from '$lib/links';
	import { SUPPORTERS_URL } from '$lib/supporters';
</script>

<section aria-labelledby="hive-hero-home" class="py-6 md:py-10 bg-black">
	<div class="max-w-4xl mx-auto px-4">
		<div class="relative overflow-hidden rounded-2xl border border-brand-orange/50 bg-gradient-to-br from-brand-orange/20 via-stone-900 to-black p-6 md:p-10">
			<div class="absolute inset-0 opacity-10" style="background-image: url('/images/honeycomb-pattern.svg'); background-size: 60px 60px;" aria-hidden="true"></div>
			<div class="relative flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8">
				<img src="/images/hustlehive-logo-160.webp" alt="" width="146" height="160" loading="lazy" class="w-16 sm:w-24 h-auto flex-shrink-0" />
				<div class="flex-1">
					<h2 id="hive-hero-home" class="text-3xl md:text-4xl font-bold text-white leading-tight">
						Become a <span class="text-brand-orange">Hive Hero</span>
					</h2>
					<p class="text-white font-semibold mt-1 mb-3">Help us build brighter futures.</p>
					<p class="text-gray-300 leading-relaxed">
						By supporting Hustle Hive, businesses and individuals can lower the cost of our programmes, or pay for places for young people who would otherwise miss out.
					</p>
				</div>
			</div>
			<div class="relative grid sm:grid-cols-2 gap-3 mt-6">
				<a href={SPONSORS_URL} class="inline-flex justify-center items-center gap-2 px-6 py-3 bg-brand-orange hover:bg-brand-orange-dark text-black font-semibold rounded-lg transition-colors duration-200">
					Explore sponsorship <span aria-hidden="true">&rarr;</span>
				</a>
				<a href={SUPPORTERS_URL} class="inline-flex justify-center items-center gap-2 px-6 py-3 border border-brand-orange text-white hover:bg-brand-orange hover:text-black font-semibold rounded-lg transition-colors duration-200">
					Meet our Hive Heroes
				</a>
			</div>
		</div>
	</div>
</section>
