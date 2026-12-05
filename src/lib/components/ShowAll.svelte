<script lang="ts">
	// "Show all" button for lists that are folded on phones (see $lib/showMore). Hidden on wider screens,
	// where the whole list is always shown.
	interface Props {
		open: boolean;
		total: number;
		/** What the list holds, e.g. "activities" */
		noun: string;
		/** Screen size from which the whole list shows anyway */
		from?: 'md' | 'lg';
		class?: string;
	}

	let { open = $bindable(), total, noun, from = 'md', class: className = '' }: Props = $props();
</script>

<button
	type="button"
	aria-expanded={open}
	onclick={() => (open = !open)}
	class="{from === 'lg' ? 'lg:hidden' : 'md:hidden'} mt-4 inline-flex items-center gap-2 min-h-11 px-4 py-2 rounded-lg border border-stone-600 text-white font-semibold text-sm hover:border-brand-orange transition-colors duration-200 {className}"
>
	{open ? 'Show fewer' : `Show all ${total} ${noun}`}
	<svg class="w-4 h-4 transition-transform {open ? 'rotate-180' : ''}" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
		<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
	</svg>
</button>
