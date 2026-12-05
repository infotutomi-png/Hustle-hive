<script lang="ts">
	// Small floating "back to top" button. So it never sits over what the visitor is reading, it only
	// appears while they scroll back up (once well down a page) and fades away about 2.5 seconds after they stop.
	// It stays while the pointer is over it or it has keyboard focus.
	import { fade } from 'svelte/transition';
	import { bookBar } from '$lib/bookBar.svelte';

	const HIDE_AFTER_MS = 2500;

	let innerHeight = $state(800);
	let scrollingUp = $state(false);
	let held = $state(false);
	let lastY = 0;
	let hideTimer: ReturnType<typeof setTimeout> | undefined;

	function onScroll() {
		const y = window.scrollY;
		const farEnoughDown = y > innerHeight * 1.5;
		if (y < lastY - 4 && farEnoughDown) {
			scrollingUp = true;
			clearTimeout(hideTimer);
			hideTimer = setTimeout(() => (scrollingUp = false), HIDE_AFTER_MS);
		} else if (y > lastY + 4 || !farEnoughDown) {
			scrollingUp = false;
			clearTimeout(hideTimer);
		}
		lastY = y;
	}

	$effect(() => () => clearTimeout(hideTimer));

	const visible = $derived(scrollingUp || held);

	function toTop() {
		held = false;
		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
	}
</script>

<svelte:window onscroll={onScroll} bind:innerHeight />

{#if visible}
	<button
		transition:fade={{ duration: 200 }}
		onclick={toTop}
		onpointerenter={() => (held = true)}
		onpointerleave={() => (held = false)}
		onfocus={() => (held = true)}
		onblur={() => (held = false)}
		aria-label="Back to top"
		class="fixed {bookBar.visible ? 'bottom-[calc(4.5rem+env(safe-area-inset-bottom))]' : 'bottom-[calc(1rem+env(safe-area-inset-bottom))]'} right-4 z-30 w-10 h-10 rounded-full bg-stone-900/85 border border-stone-600 text-brand-orange backdrop-blur-sm shadow-lg hover:border-brand-orange hover:bg-stone-800 transition-[color,background-color,border-color,bottom] duration-200 flex items-center justify-center"
	>
		<svg class="w-[1.125rem] h-[1.125rem]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
			<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 15l7-7 7 7" />
		</svg>
	</button>
{/if}
