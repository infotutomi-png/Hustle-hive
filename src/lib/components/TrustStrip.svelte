<script lang="ts">
	// Row of quick trust signals under the homepage hero. Each one links to where it's explained.
	interface Props {
		class?: string;
	}

	let { class: className = '' }: Props = $props();

	const items = [
		{
			label: 'AQA registered centre',
			href: '/about#accreditation',
			// rosette
			paths: ['M12 15a6 6 0 100-12 6 6 0 000 12z', 'M8.21 13.89L7 21l5-3 5 3-1.21-7.12']
		},
		{
			label: 'Non-profit CIC',
			href: '/about',
			paths: ['M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z']
		},
		{
			label: 'Run by experienced teachers',
			href: '/about#team',
			paths: ['M12 14l9-5-9-5-9 5 9 5z', 'M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z']
		},
		{
			label: 'Lottery-funded programmes',
			href: '/programmes/makers-to-market',
			paths: ['M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z']
		}
	];
</script>

<!-- Phones: two by two, so the words can be bigger, left-aligned like the rest of the hero.
     Bigger screens: four across, centred like the hero there. The 1px gap shows the background through as the dividing lines. -->
<ul class="grid grid-cols-2 sm:grid-cols-4 gap-px rounded-2xl overflow-hidden bg-stone-700/60 border border-stone-700/60 max-w-3xl mx-auto {className}" aria-label="Why choose Hustle Hive">
	{#each items as item}
		<li class="bg-stone-900">
			<a href={item.href} class="flex flex-col items-start md:items-center gap-2 h-full p-3 md:py-4 md:px-2 text-left md:text-center text-balance hover:bg-stone-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-orange transition-colors duration-200">
				<svg class="w-6 h-6 md:w-7 md:h-7 text-brand-orange flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
					{#each item.paths as d}<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" {d} />{/each}
				</svg>
				<span class="text-[0.875rem] font-semibold leading-tight text-white">{item.label}</span>
			</a>
		</li>
	{/each}
</ul>
