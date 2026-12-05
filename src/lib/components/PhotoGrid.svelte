<script lang="ts">
	// A programme's photos as a grid, so every picture is on show without swiping sideways.
	// Two columns (three on bigger screens when the photos fill whole rows). With an odd number of photos
	// the first one runs the full width, so the last row is never left with a gap.
	interface Props {
		images: string[];
		alt?: string;
	}

	let { images, alt = 'Photo' }: Props = $props();

	const threeAcross = $derived(images.length >= 3 && images.length % 3 === 0);
	const featureFirst = $derived(images.length % 2 === 1);
</script>

<ul class="grid grid-cols-2 {threeAcross ? 'md:grid-cols-3' : ''} gap-3 md:gap-4" aria-label="{alt} photos">
	{#each images as image, index}
		{@const featured = featureFirst && index === 0}
		<li class={featured ? `col-span-2 ${threeAcross ? 'md:col-span-1' : ''}` : ''}>
			<img
				width="1200"
				height="800"
				src={image}
				alt="{alt} {index + 1}"
				loading="lazy"
				class="w-full object-cover rounded-xl md:rounded-2xl border border-stone-700/50 {featured
					? `aspect-[3/2] ${threeAcross ? 'md:aspect-[4/3]' : 'md:aspect-[16/9]'}`
					: 'aspect-[4/3]'}"
			/>
		</li>
	{/each}
</ul>
