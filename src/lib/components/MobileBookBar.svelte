<script lang="ts">
	// Small floating "Book a course" button in the bottom-right corner on phones and tablets,
	// where the header's booking button is tucked away in the menu.
	// It appears once the visitor has scrolled past the top of the page, and hides again when the
	// footer (which has its own booking link) comes into view.
	// Not shown on the Alternative Provision pages: those are for schools and local authorities.
	// While the homepage's Alternative Provision section is on screen, it offers "Make a referral" instead,
	// and it steps aside over any section marked data-book-bar="hide" (the Hive Hero sponsorship box),
	// so it doesn't compete with that section's own button.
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
	let quietSectionInView = $state(false);

	$effect(() => {
		const footer = document.querySelector('footer');
		if (!footer) return;
		const observer = new IntersectionObserver(([entry]) => (footerInView = entry.isIntersecting));
		observer.observe(footer);
		return () => observer.disconnect();
	});

	// Watch for the Alternative Provision section (id="alternative-provision") and any data-book-bar="hide"
	// section filling the middle of the screen. Looked up again on each page change, as only some pages have them.
	$effect(() => {
		void page.url.pathname;
		schoolsSectionInView = false;
		quietSectionInView = false;
		const middleOfScreen = { rootMargin: '-45% 0px -45% 0px' };
		const observers: IntersectionObserver[] = [];

		const schools = document.getElementById('alternative-provision');
		if (schools) {
			const observer = new IntersectionObserver(([entry]) => (schoolsSectionInView = entry.isIntersecting), middleOfScreen);
			observer.observe(schools);
			observers.push(observer);
		}

		const quiet = document.querySelectorAll('[data-book-bar="hide"]');
		if (quiet.length) {
			const showing = new Set<Element>();
			const observer = new IntersectionObserver((entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) showing.add(entry.target);
					else showing.delete(entry.target);
				}
				quietSectionInView = showing.size > 0;
			}, middleOfScreen);
			quiet.forEach((el) => observer.observe(el));
			observers.push(observer);
		}

		return () => observers.forEach((o) => o.disconnect());
	});

	const onAPPage = $derived(page.url.pathname === AP_URL || page.url.pathname.startsWith(AP_URL + '/'));

	// 1024px is Tailwind's "lg", where the header button appears
	const visible = $derived(
		innerWidth > 0 &&
			innerWidth < 1024 &&
			!onAPPage &&
			!footerInView &&
			!quietSectionInView &&
			scrollY > innerHeight * 0.8
	);

	// Lets the back-to-top button sit above this one
	$effect(() => {
		bookBar.visible = visible;
	});

	const buttonClass =
		'flex items-center gap-2 min-h-11 pl-4 pr-5 py-2.5 rounded-full bg-brand-orange hover:bg-brand-orange-dark text-black text-[0.9375rem] font-bold shadow-lg shadow-black/50 ring-1 ring-black/30 transition-colors duration-200';
</script>

<svelte:window bind:scrollY bind:innerHeight bind:innerWidth />

{#if visible}
	<div
		data-track="sticky-bar"
		transition:fly={{ y: 24, duration: 200, easing: cubicOut }}
		class="lg:hidden fixed right-5 bottom-[calc(1.25rem+env(safe-area-inset-bottom))] z-30"
	>
		{#if schoolsSectionInView}
			<a href={contactHref('school-referral')} class={buttonClass}>
				<svg class="w-[1.125rem] h-[1.125rem]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
				</svg>
				Make a referral
			</a>
		{:else}
			<a href={BOOKINGS_URL} target="_blank" rel="noopener noreferrer" class={buttonClass}>
				<svg class="w-[1.125rem] h-[1.125rem]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
				</svg>
				Book a course<span class="sr-only"> (opens in a new tab)</span>
			</a>
		{/if}
	</div>
{/if}
