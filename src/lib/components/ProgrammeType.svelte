<script lang="ts">
	// Coloured "type" label, e.g. Home education or Holiday club (see $lib/programmeTypes).
	// Pass `type`, or leave it out on a programme page to use that page's type from programmes.json.
	import { page } from '$app/state';
	import { typeForPath, typeInfo } from '$lib/programmeTypes';

	interface Props {
		type?: string;
		size?: 'sm' | 'md';
		class?: string;
	}

	let { type, size = 'md', class: className = '' }: Props = $props();

	const info = $derived(type !== undefined ? typeInfo(type) : typeForPath(page.url.pathname));
</script>

{#if info}
	<span
		class="inline-flex items-center rounded-full border font-semibold {info.classes} {size === 'sm'
			? 'px-2.5 py-0.5 text-[0.8125rem]'
			: 'px-3.5 py-1 text-sm'} {className}"
	>
		{info.label}
	</span>
{/if}
