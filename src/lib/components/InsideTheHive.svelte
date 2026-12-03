<script lang="ts">
	// "Inside Hustle HQ" photo strip for the homepage.
	// Add photos in src/lib/content/inside-the-hive.json (or in the CMS) — the strip grows to fit.
	// Only the first four photos are shown (one row on desktop, 2 × 2 on phones) to keep the homepage short.
	import content from '$lib/content/inside-the-hive.json';

	const photos = content.photos.slice(0, 4);
</script>

{#if photos.length}
	<section class="py-16 md:py-20 bg-gradient-to-b from-stone-950 to-black">
		<div class="max-w-6xl mx-auto px-4">
			<h2 class="text-3xl md:text-4xl font-bold text-white text-center mb-8">{content.heading}</h2>
		</div>

		<!-- 2 across on phones, 4 on larger screens -->
		<ul class="grid grid-cols-2 md:grid-cols-4 gap-3 px-4 max-w-6xl mx-auto" aria-label={content.heading}>
			{#each photos as photo}
				<li>
					<img
						src={photo.image}
						alt={photo.alt}
						loading="lazy"
						decoding="async"
						width="400"
						height="400"
						class="w-full aspect-square object-cover rounded-xl border border-stone-700/50"
					/>
				</li>
			{/each}
		</ul>

		<div class="max-w-6xl mx-auto px-4 mt-8 text-center">
			<p class="text-gray-300 text-lg mb-5">{content.caption}</p>
			<a
				href={content.buttonHref}
				class="inline-flex items-center gap-2 px-6 py-3 bg-stone-700/60 hover:bg-stone-600/60 text-white font-medium rounded-lg transition-colors duration-200 border border-stone-600/50"
			>
				{content.buttonLabel}
				<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
				</svg>
			</a>
		</div>
	</section>
{/if}
