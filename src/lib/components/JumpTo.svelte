<script lang="ts">
	// "On this page" links to a page's sections. One swipeable row on phones (so it stays short), wrapping on wider screens.
	interface Props {
		links: { href: string; label: string }[];
		label?: string;
		class?: string;
	}

	let { links, label = 'On this page', class: className = '' }: Props = $props();
</script>

<nav aria-label={label} class={className}>
	<ul class="flex md:flex-wrap gap-2 overflow-x-auto md:overflow-visible -mx-5 px-5 md:mx-0 md:px-0 pb-1 [scrollbar-width:none]">
		{#each links as link}
			<li class="flex-shrink-0">
				<a
					href={link.href}
					class="block px-4 py-2 rounded-full border border-stone-700 bg-stone-900/60 text-sm font-medium text-gray-200 whitespace-nowrap hover:border-brand-orange hover:text-brand-orange transition-colors duration-200"
				>
					{link.label}
				</a>
			</li>
		{/each}
	</ul>
</nav>
