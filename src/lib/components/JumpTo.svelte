<script lang="ts">
	// "On this page" links to a page's sections. Nothing here scrolls sideways.
	// Phones and tablets: a compact menu (list icon, label, chevron), closed until tapped, that closes again
	// as soon as a section is picked. Wide screens (lg and up, where every link fits on one line): a row of links,
	// which wraps onto a second line rather than scrolling if a page ever has more links than fit.
	// Every section with an id gets a top margin (layout.css), so its heading lands below the floating menu bar.
	import { flushSync } from 'svelte';

	interface Props {
		links: { href: string; label: string }[];
		label?: string;
		class?: string;
	}

	let { links, label = 'On this page', class: className = '' }: Props = $props();

	let open = $state(false);

	// Close the menu before the browser works out where the section is, so the page lands on its heading
	function pick() {
		flushSync(() => (open = false));
	}
</script>

<nav aria-label={label} class={className}>
	<details bind:open class="group lg:hidden rounded-xl bg-stone-900 border border-stone-700/60">
		<summary
			class="flex items-center gap-3 min-h-12 px-4 py-2 rounded-xl group-open:rounded-b-none cursor-pointer select-none list-none [&::-webkit-details-marker]:hidden text-white font-semibold hover:bg-stone-800/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-orange transition-colors duration-200"
		>
			<svg class="w-5 h-5 flex-shrink-0 text-brand-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
				<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01" />
			</svg>
			<span class="flex-1">On this page</span>
			<svg class="w-5 h-5 flex-shrink-0 text-brand-orange transition-transform duration-200 group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
				<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
			</svg>
		</summary>
		<ul class="border-t border-stone-700/60 divide-y divide-stone-700/60">
			{#each links as link}
				<li class="last:*:rounded-b-xl">
					<a
						href={link.href}
						onclick={pick}
						class="flex items-center justify-between gap-3 min-h-12 px-4 py-2 text-gray-200 hover:text-brand-orange hover:bg-stone-800/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-orange transition-colors duration-200"
					>
						{link.label}
						<svg class="w-4 h-4 flex-shrink-0 text-brand-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7l10 10m0 0V8m0 9H8" />
						</svg>
					</a>
				</li>
			{/each}
		</ul>
	</details>

	<ul class="hidden lg:flex flex-wrap gap-2">
		{#each links as link}
			<li>
				<a
					href={link.href}
					class="block px-4 py-2 rounded-full border border-stone-700 bg-stone-900/60 text-sm font-medium text-gray-200 hover:border-brand-orange hover:text-brand-orange transition-colors duration-200"
				>
					{link.label}
				</a>
			</li>
		{/each}
	</ul>
</nav>
