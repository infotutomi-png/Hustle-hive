<script lang="ts">
	// "Inside Hustle HQ" for the homepage: three labelled photos of the kit.
	// Edit in src/lib/content/inside-the-hive.json (or the CMS). The first three photos with a label are shown.
	import content from '$lib/content/inside-the-hive.json';
	import { noOrphan } from '$lib/text';

	const photos = content.photos.filter((p) => p.title?.trim()).slice(0, 3);
</script>

{#if photos.length}
	<section aria-labelledby="hq-home" class="py-6 md:py-20 bg-gradient-to-b from-stone-950 to-black">
		<div class="max-w-6xl mx-auto px-5">
			<div class="mb-5 md:mb-8 md:text-center">
				<h2 id="hq-home" class="section-heading-bar md:before:hidden text-[clamp(1.5rem,8vw,1.875rem)] md:text-4xl font-bold text-white">{content.heading}</h2>
				<p class="text-gray-200 mt-2 md:text-lg text-pretty">{noOrphan(content.caption)}</p>
			</div>

			<!-- Phones: a row you swipe through, about two cards on screen with the next one peeking in.
			     Bigger screens: three across. Focusable so keyboard users can scroll it too. -->
			<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
			<ul
				tabindex="0"
				class="flex md:grid md:grid-cols-3 gap-3 md:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-px-5 -mx-5 px-5 md:mx-0 md:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-xl"
				aria-label={content.heading}
			>
				{#each photos as photo}
					<li class="w-[58%] sm:w-[40%] md:w-auto flex-shrink-0 snap-start rounded-xl md:rounded-2xl overflow-hidden bg-stone-900/70 border border-stone-700/60 flex flex-col">
						<img
							src={photo.image}
							alt={photo.alt}
							loading="lazy"
							decoding="async"
							width="400"
							height="400"
							class="w-full aspect-square object-cover"
						/>
						<div class="p-4 md:p-5">
							<p class="text-white font-bold text-base md:text-lg leading-tight text-balance">{photo.title}</p>
							{#if photo.subtitle}<p class="text-gray-200 text-sm leading-snug mt-1 text-balance">{photo.subtitle}</p>{/if}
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
