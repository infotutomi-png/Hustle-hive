<script lang="ts">
	// "About Hustle Hive" section for the homepage: a short intro and three things we stand for.
	// Intro text: src/lib/content/home.json → about (CMS: Home Page → About Hustle Hive section).
	import home from '$lib/content/home.json';
	import { noOrphan } from '$lib/text';

	const about = home.about;

	const points = [
		{ text: 'Creative, skills-based learning', path: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z' },
		{ text: 'Community focused and inclusive', path: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z' },
		{ text: 'Helping young people thrive', path: 'M12 21V11m0 0c0-3.5 2.5-6 7-6 0 4.5-2.5 6.5-7 6zm0 0C12 8 10 5.5 5 5.5c0 4 2.5 5.5 7 5.5z' }
	];
</script>

<section aria-labelledby="about-home" class="pt-8 pb-6 md:pt-12 md:pb-20 bg-gradient-to-b from-black to-stone-950">
	<div class="max-w-4xl mx-auto px-5">
		<div class="md:text-center">
			<h2 id="about-home" class="section-heading-bar md:before:hidden text-[clamp(1.5rem,8vw,1.875rem)] md:text-4xl font-bold text-white mb-4 md:mb-5">{about.heading}</h2>
			<p class="text-gray-300 md:text-lg leading-relaxed text-pretty">
				{noOrphan(about.text)}
			</p>
		</div>

		<!-- Phones: a left-aligned list, icon beside each line, so each point reads on one line.
		     Bigger screens: three across with dividers, centred like the heading above. -->
		<ul class="grid gap-4 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-stone-700/60 mt-8 md:mt-10">
			{#each points as point}
				<li class="flex items-center sm:flex-col md:flex-row sm:justify-center gap-3 sm:gap-2 md:gap-3 sm:px-2 sm:text-center md:text-left">
					<svg class="w-8 h-8 text-brand-orange flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d={point.path} />
					</svg>
					<span class="text-gray-200 md:text-base leading-snug text-balance">{point.text}</span>
				</li>
			{/each}
		</ul>

		<p class="mt-8 md:text-center">
			<a href={about.buttonHref} class="inline-flex items-center gap-2 text-brand-orange font-semibold hover:underline">
				{about.buttonLabel} <span aria-hidden="true">&rarr;</span>
			</a>
		</p>
	</div>
</section>
