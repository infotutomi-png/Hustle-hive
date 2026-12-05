<script lang="ts">
	// "Inside Hustle HQ" for the homepage: up to four labelled photos of the real kit.
	// Edit in src/lib/content/inside-the-hive.json (or the CMS). The first four photos with a label are shown.
	import content from '$lib/content/inside-the-hive.json';
	import { noOrphan } from '$lib/text';

	const photos = content.photos.filter((p) => p.title?.trim()).slice(0, 4);
	// Phones show two per row, so with an odd number the last one is left out there (it shows on bigger screens)
	const hideLastOnPhones = photos.length > 1 && photos.length % 2 === 1;
	const desktopCols = photos.length >= 4 ? 'md:grid-cols-4' : photos.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2';
</script>

{#if photos.length}
	<section aria-labelledby="hq-home" class="py-6 md:py-20 bg-gradient-to-b from-stone-950 to-black">
		<div class="max-w-6xl mx-auto px-5">
			<div class="mb-6 md:mb-8 md:text-center">
				<h2 id="hq-home" class="section-heading-bar md:before:hidden text-[clamp(1.5rem,8vw,1.875rem)] md:text-4xl font-bold text-white">{content.heading}</h2>
				<p class="text-gray-200 mt-2 md:text-lg text-pretty">{noOrphan(content.caption)}</p>
			</div>

			<!-- Two by two on phones, one row on bigger screens. Every photo is cropped to the same 4:3 shape,
			     and each card is a subgrid of its row (photo, label, small line) so neighbouring labels line up. -->
			<ul class="grid grid-cols-2 {desktopCols} gap-3 md:gap-5" aria-label={content.heading}>
				{#each photos as photo, i}
					<li
						class="{hideLastOnPhones && i === photos.length - 1 ? 'hidden md:grid' : 'grid'} grid-rows-subgrid row-span-3 gap-y-0 rounded-xl md:rounded-2xl overflow-hidden bg-stone-900/70 border border-stone-700/60"
					>
						<img
							src={photo.image}
							alt={photo.alt}
							loading="lazy"
							decoding="async"
							width="900"
							height="675"
							class="w-full aspect-[4/3] object-cover"
						/>
						<p class="px-3 pt-3 md:px-4 md:pt-4 text-white font-bold text-base md:text-lg leading-tight text-balance">{photo.title}</p>
						<p class="px-3 pt-1 pb-3 md:px-4 md:pb-4 text-gray-300 text-sm leading-snug text-balance">{photo.subtitle}</p>
					</li>
				{/each}
			</ul>

			<p class="mt-6 md:mt-8 md:text-center">
				<a href={content.buttonHref} class="inline-flex items-center gap-2 text-brand-orange font-semibold hover:underline">
					{content.buttonLabel} <span aria-hidden="true">&rarr;</span>
				</a>
			</p>
		</div>
	</section>
{/if}
