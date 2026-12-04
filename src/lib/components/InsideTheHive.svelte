<script lang="ts">
	// "Inside Hustle HQ" for the homepage: three labelled photos of the kit.
	// Edit in src/lib/content/inside-the-hive.json (or the CMS). The first three photos with a label are shown.
	import content from '$lib/content/inside-the-hive.json';

	const photos = content.photos.filter((p) => p.title?.trim()).slice(0, 3);
</script>

{#if photos.length}
	<section aria-labelledby="hq-home" class="py-6 md:py-20 bg-gradient-to-b from-stone-950 to-black">
		<div class="max-w-6xl mx-auto px-5">
			<div class="mb-5 md:mb-8 md:text-center">
				<h2 id="hq-home" class="text-3xl md:text-4xl font-bold text-white border-l-4 border-brand-orange pl-3 md:border-0 md:pl-0">{content.heading}</h2>
				<p class="text-gray-200 mt-2 md:text-lg">{content.caption}</p>
			</div>

			<ul class="grid grid-cols-3 gap-2.5 md:gap-5" aria-label={content.heading}>
				{#each photos as photo}
					<li class="rounded-xl md:rounded-2xl overflow-hidden bg-stone-900/70 border border-stone-700/60 flex flex-col">
						<img
							src={photo.image}
							alt={photo.alt}
							loading="lazy"
							decoding="async"
							width="400"
							height="400"
							class="w-full aspect-square object-cover"
						/>
						<div class="px-2.5 py-2 md:px-5 md:py-4">
							<p class="text-white font-bold text-sm md:text-lg leading-tight">{photo.title}</p>
							{#if photo.subtitle}<p class="text-gray-300 text-[0.8rem] md:text-sm leading-snug mt-0.5">{photo.subtitle}</p>{/if}
						</div>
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
