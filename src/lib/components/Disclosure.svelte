<script lang="ts">
	// One panel that opens and closes: a heading or question with a chevron, and the content below it.
	// Shared by the FAQ lists and other "click to open" panels, so they all look and behave the same.
	import type { Snippet } from 'svelte';

	let {
		summary,
		children,
		class: className = ''
	}: { summary: string; children: Snippet; class?: string } = $props();
</script>

<details class="group rounded-xl bg-stone-900/50 border border-stone-700/50 open:border-stone-600 {className}">
	<summary
		class="flex items-center justify-between gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden px-5 py-4 text-[1.05rem] md:text-lg font-semibold text-white hover:text-brand-orange rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange transition-colors duration-200"
	>
		{summary}
		<svg class="w-5 h-5 flex-shrink-0 text-brand-orange transition-transform duration-200 group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
			<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
		</svg>
	</summary>
	<div class="px-5 pb-5 -mt-1">
		{@render children()}
	</div>
</details>
