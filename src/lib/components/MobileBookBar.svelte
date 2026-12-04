<script lang="ts">
	// Slim "Book a course" bar stuck to the bottom of the screen on phones and tablets,
	// where the header's booking button is tucked away in the menu.
	// It appears once the visitor has scrolled past the top of the page, and hides again when the
	// footer (which has its own booking link) comes into view.
	// Not shown on the Alternative Provision pages: those are for schools and local authorities.
	// While the homepage's Alternative Provision section is on screen, it offers "Make a referral" instead.
	import { fly } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import { page } from '$app/state';
	import { AP_URL, BOOKINGS_URL, contactHref } from '$lib/links';
	import { bookBar } from '$lib/bookBar.svelte';

	let scrollY = $state(0);
	let innerHeight = $state(800);
	let innerWidth = $state(0);
	let footerInView = $state(false);
	let schoolsSectionInView = $state(false);

	$effect(() => {
		const footer = document.querySelector('footer');
		if (!footer) return;
		const observer = new IntersectionObserver(([entry]) => (footerInView = entry.isIntersecting));
		observer.observe(footer);
		return () => observer.disconnect();
	});

	// Watch for the Alternative Provision section (id="alternative-provision") filling the middle of the
	// screen. Looked up again on each page change, as only some pages have it.
	$effect(() => {
		void page.url.pathname;
		schoolsSectionInView = false;
		const section = document.getElementById('alternative-provision');
		if (!section) return;
		const observer = new IntersectionObserver(([entry]) => (schoolsSectionInView = entry.isIntersecting), {
			rootMargin: '-45% 0px -45% 0px'
		});
		observer.observe(section);
		return () => observer.disconnect();
	});

	const onAPPage = $derived(page.url.pathname === AP_URL || page.url.pathname.startsWith(AP_URL + '/'));

	// 1024px is Tailwind's "lg", where the header button appears
	const visible = $derived(
		innerWidth > 0 && innerWidth < 1024 && !onAPPage && !footerInView && scrollY > innerHeight * 0.8
	);

	$effect(() => {
		bookBar.visible = visible;
	});

	const buttonClass =
		'flex items-center justify-center gap-2 w-full py-3 bg-brand-orange hover:bg-brand-orange-dark text-black font-bold rounded-xl transition-colors duration-200';
</script>

<svelte:window bind:scrollY bind:innerHeight bind:innerWidth />

{#if visible}
	<div
		data-track="sticky-bar"
		transition:fly={{ y: 80, duration: 250, easing: cubicOut }}
		class="lg:hidden fixed inset-x-0 bottom-0 z-30 bg-black/85 backdrop-blur-md border-t border-stone-700/60 px-5 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]"
	>
		{#if schoolsSectionInView}
			<a href={contactHref('school-referral')} class={buttonClass}>
				Make a referral
				<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
				</svg>
			</a>
		{:else}
			<a href={BOOKINGS_URL} target="_blank" rel="noopener noreferrer" class={buttonClass}>
				Book a course<span class="sr-only"> (opens in a new tab)</span>
				<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
				</svg>
			</a>
		{/if}
	</div>
{/if}
