<script lang="ts">
	// "About Hustle Hive" section for the homepage, with the National Lottery funding story
	import home from '$lib/content/home.json';

	const about = home.about;
	const funding = about.funding;
</script>

<section class="py-16 md:py-20 bg-gradient-to-b from-black to-stone-950">
	<div class="max-w-5xl mx-auto px-4">
		<!-- Intro -->
		<div class="max-w-3xl mx-auto text-center mb-8">
			<div class="w-12 h-12 bg-brand-orange/20 rounded-full flex items-center justify-center mx-auto mb-5">
				<svg class="w-6 h-6 text-brand-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
				</svg>
			</div>
			<h2 class="text-3xl md:text-4xl font-bold text-white mb-5">{about.heading}</h2>
			<p class="text-gray-300 text-lg leading-relaxed">
				{about.text}
			</p>
		</div>

		<!-- Funder line (the Makers to Market details are on its own card and page) -->
		<div class="max-w-3xl mx-auto flex flex-col sm:flex-row items-center gap-4 sm:gap-6 rounded-2xl bg-stone-900/50 border border-stone-700/50 px-5 py-4 text-center sm:text-left">
			<img
				src="/images/national-lottery-community-fund-digital-logo-black-background.webp"
				alt="The National Lottery Community Fund"
				width="800"
				height="391"
				loading="lazy"
				class="h-12 w-auto flex-shrink-0"
			/>
			<p class="text-gray-300">
				<strong class="text-white">{funding.heading}.</strong>
				<a href="/programmes/makers-to-market" class="text-brand-orange font-semibold hover:underline whitespace-nowrap">Makers to Market <span aria-hidden="true">&rarr;</span></a>
			</p>
		</div>

		<!-- Learn more -->
		<div class="text-center mt-8">
			<a
				href={about.buttonHref}
				class="inline-flex items-center gap-2 px-6 py-3 bg-stone-700/60 hover:bg-stone-600/60 text-white font-medium rounded-lg transition-colors duration-200 border border-stone-600/50"
			>
				{about.buttonLabel}
				<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
				</svg>
			</a>
		</div>
	</div>
</section>
