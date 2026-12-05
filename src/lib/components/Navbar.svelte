<script lang="ts">
	import { fade, fly } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import { page } from '$app/state';
	import { AP_URL, BOOKINGS_URL, COMMUNITY_URL } from '$lib/links';

	let mobileMenuOpen = $state(false);

	// Once the page has scrolled, the bar slims down (smaller logo, less padding) so it covers less of the page
	let scrollY = $state(0);
	const compact = $derived(scrollY > 24);

	function toggleMenu() {
		mobileMenuOpen = !mobileMenuOpen;
	}

	function closeMenu() {
		mobileMenuOpen = false;
	}

	// While the mobile menu is open, stop the page behind it from scrolling
	$effect(() => {
		if (!mobileMenuOpen) return;
		const previous = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
		return () => {
			document.body.style.overflow = previous;
		};
	});

	// Esc closes the mobile menu
	function onKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape' && mobileMenuOpen) closeMenu();
	}

	// Same items on desktop and in the mobile menu
	// "Book a course" is the orange button. (A News / Stories item can be added once there are posts.)
	const menuItems: { label: string; href: string; icon: string; external?: boolean; section: string[] }[] = [
		{ label: 'About', href: '/about', icon: 'info', section: ['/about'] },
		{ label: 'Community & Youth', href: COMMUNITY_URL, icon: 'people', section: [COMMUNITY_URL, '/programmes'] },
		{ label: 'Alternative Provision', href: AP_URL, icon: 'graduation', section: [AP_URL] },
		{ label: 'Contact', href: '/contact', icon: 'mail', section: ['/contact'] }
	];

	// Highlight the section the visitor is in
	const isCurrent = (item: (typeof menuItems)[number]) =>
		item.section.some((s) => page.url.pathname === s || page.url.pathname.startsWith(s + '/'));
</script>

<svelte:window onkeydown={onKeydown} bind:scrollY />

<nav class="fixed top-0 left-0 right-0 z-50" data-track="menu">
	<div class="mx-5 transition-[margin] duration-200 {compact ? 'mt-2' : 'mt-4'}">
		<!-- Dark frosted glass, so the logo stays readable over bright photos -->
		<div class="backdrop-blur-md backdrop-saturate-150 bg-stone-900/75 border border-white/15 shadow-lg shadow-black/30 rounded-xl px-4 sm:px-6 transition-[padding] duration-200 {compact ? 'py-1.5' : 'py-2.5 sm:py-3'}">
			<div class="flex items-center justify-between max-w-7xl mx-auto">
				<!-- Logo (the wordmark is a little smaller on phones under 360px wide, so it clears the menu button) -->
				<a href="/" class="flex items-center gap-2.5">
					<img src="/images/hustlehive-logo-160.webp" alt="Hustle Hive" width="146" height="160" class="{compact ? 'h-9' : 'h-12'} w-auto transition-[height] duration-200" />
					<img src="/images/logo-title-48.webp" alt="" width="268" height="48" class="{compact ? 'h-6' : 'h-[1.6rem] min-[360px]:h-[1.85rem]'} w-auto transition-[height] duration-200" />
				</a>

				<!-- Navigation Links -->
				<div class="hidden lg:flex items-center gap-6 xl:gap-8">
					{#each menuItems as item}
						<a
							href={item.href}
							target={item.external ? '_blank' : undefined}
							rel={item.external ? 'noopener noreferrer' : undefined}
							aria-current={isCurrent(item) ? 'page' : undefined}
							class="text-white hover:text-brand-orange transition-colors duration-200 font-medium whitespace-nowrap underline-offset-8 decoration-2 decoration-brand-orange {isCurrent(item) ? 'underline' : ''}"
						>
							{item.label}
						</a>
					{/each}
				</div>

				<!-- CTA Button -->
				<a
					href={BOOKINGS_URL}
					target="_blank"
					rel="noopener noreferrer"
					class="hidden lg:block px-5 py-2 bg-brand-orange text-black font-semibold rounded-lg hover:bg-brand-orange-dark transition-colors duration-200 whitespace-nowrap"
				>
					Book a course
				</a>

				<!-- Mobile Menu Button -->
				<button
					class="lg:hidden text-brand-orange p-2"
					aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
					aria-expanded={mobileMenuOpen}
					aria-controls="mobile-menu"
					onclick={toggleMenu}
				>
					{#if mobileMenuOpen}
						<svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
						</svg>
					{:else}
						<svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
						</svg>
					{/if}
				</button>
			</div>
		</div>
	</div>
</nav>

<!-- Mobile Menu Overlay -->
{#if mobileMenuOpen}
	<div id="mobile-menu" class="fixed inset-0 z-40 lg:hidden overflow-y-auto" data-track="mobile-menu">
		<!-- Backdrop -->
		<button
			transition:fade={{ duration: 250, easing: cubicOut }}
			class="absolute inset-0 bg-black/80 backdrop-blur-sm"
			onclick={closeMenu}
			aria-label="Close menu"
		></button>

		<!-- Menu Panel -->
		<div
			transition:fly={{ y: -30, duration: 300, easing: cubicOut }}
			class="absolute inset-x-0 top-0 min-h-screen bg-gradient-to-b from-stone-900 via-stone-950 to-black pt-24 pb-12 px-6"
		>
			<!-- Menu Items -->
			<div class="space-y-2">
				{#each menuItems as item}
					<a
						href={item.href}
						target={item.external ? '_blank' : undefined}
						rel={item.external ? 'noopener noreferrer' : undefined}
						onclick={closeMenu}
						class="flex items-center gap-4 px-4 py-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors duration-200"
					>
						<!-- Icon -->
						<div class="w-12 h-12 rounded-full bg-brand-orange/20 flex items-center justify-center">
							{#if item.icon === 'info'}
								<svg class="w-6 h-6 text-brand-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
								</svg>
							{:else if item.icon === 'people'}
								<svg class="w-6 h-6 text-brand-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
								</svg>
							{:else if item.icon === 'graduation'}
								<svg class="w-6 h-6 text-brand-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l9-5-9-5-9 5 9 5z" />
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
								</svg>
							{:else if item.icon === 'tools'}
								<svg class="w-6 h-6 text-brand-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437" />
								</svg>
							{:else if item.icon === 'mail'}
								<svg class="w-6 h-6 text-brand-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
								</svg>
							{/if}
						</div>

						<!-- Label -->
						<span class="text-xl font-semibold text-white">{item.label}</span>

						<!-- Arrow -->
						{#if item.external}
							<svg class="w-5 h-5 text-gray-300 ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
							</svg>
						{:else}
							<svg class="w-5 h-5 text-gray-300 ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
							</svg>
						{/if}
					</a>
				{/each}
			</div>

			<!-- CTA Button -->
			<div class="mt-8">
				<a
					href={BOOKINGS_URL}
					target="_blank"
					rel="noopener noreferrer"
					onclick={closeMenu}
					class="flex items-center justify-center gap-2 w-full px-6 py-4 bg-brand-orange hover:bg-brand-orange-dark text-black font-bold rounded-xl transition-colors duration-200 text-lg"
				>
					Book a course
					<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
					</svg>
				</a>
			</div>

			<!-- Logo at bottom -->
			<div class="absolute bottom-12 left-0 right-0 flex justify-center opacity-30 pointer-events-none [@media(max-height:860px)]:hidden">
				<img src="/images/hustlehive-logo-160.webp" alt="" width="146" height="160" class="h-20 w-auto" />
			</div>
		</div>
	</div>
{/if}
