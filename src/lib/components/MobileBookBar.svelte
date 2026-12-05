<script lang="ts">
	// Small floating "Book a course" button in the bottom-right corner on phones and tablets,
	// where the header's booking button is tucked away in the menu.
	// It appears once the visitor has scrolled past the top of the page, and hides again when the
	// footer (which has its own booking link) comes into view.
	// Not shown on the homepage (its sections and the menu already link to bookings, and it covered content there)
	// or on the Alternative Provision pages (those are for schools and local authorities).
	import { fly } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import { page } from '$app/state';
	import { AP_URL, BOOKINGS_URL } from '$lib/links';
	import { bookBar } from '$lib/bookBar.svelte';

	let scrollY = $state(0);
	let innerHeight = $state(800);
	let innerWidth = $state(0);
	let footerInView = $state(false);

	$effect(() => {
		const footer = document.querySelector('footer');
		if (!footer) return;
		const observer = new IntersectionObserver(([entry]) => (footerInView = entry.isIntersecting));
		observer.observe(footer);
		return () => observer.disconnect();
	});

	const onHome = $derived(page.url.pathname === '/');
	const onAPPage = $derived(page.url.pathname === AP_URL || page.url.pathname.startsWith(AP_URL + '/'));

	// 1024px is Tailwind's "lg", where the header button appears
	const visible = $derived(
		innerWidth > 0 && innerWidth < 1024 && !onHome && !onAPPage && !footerInView && scrollY > innerHeight * 0.8
	);

	// Lets the back-to-top button sit above this one
	$effect(() => {
		bookBar.visible = visible;
	});
</script>

<svelte:window bind:scrollY bind:innerHeight bind:innerWidth />

{#if visible}
	<div
		data-track="sticky-bar"
		transition:fly={{ y: 24, duration: 200, easing: cubicOut }}
		class="lg:hidden fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-30"
	>
		<a
			href={BOOKINGS_URL}
			target="_blank"
			rel="noopener noreferrer"
			class="flex items-center gap-2 min-h-11 pl-4 pr-5 py-2 rounded-full bg-brand-orange hover:bg-brand-orange-dark text-black text-[0.9375rem] font-bold shadow-lg shadow-black/50 ring-1 ring-black/30 transition-colors duration-200"
		>
			<svg class="w-[1.125rem] h-[1.125rem]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
				<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
			</svg>
			Book a course<span class="sr-only"> (opens in a new tab)</span>
		</a>
	</div>
{/if}
