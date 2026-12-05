<script lang="ts">
	import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import SubjectTags from '$lib/components/SubjectTags.svelte';
	import programmesContent from '$lib/content/programmes.json';
	import { activeProgrammes } from '$lib/programmes';
	import { BOOKINGS_URL, contactHref, isExternal } from '$lib/links';
	import FaqSection from '$lib/components/FaqSection.svelte';
	import parentFaqs from '$lib/content/parent-faqs.json';
	import ProgrammeType from '$lib/components/ProgrammeType.svelte';
	import { PROGRAMME_TYPES } from '$lib/programmeTypes';
	import { AUDIENCES, audienceInfo } from '$lib/audiences';
	import { onMount } from 'svelte';
	import { replaceState } from '$app/navigation';

	// Archived programmes are left out (see $lib/programmes)
	const programmes = activeProgrammes as (typeof activeProgrammes[number] & { type?: string; audience?: string })[];

	// Filter buttons: only the types that live programmes actually use. Linkable as ?type=home-education
	const types = PROGRAMME_TYPES.filter((t) => programmes.some((p) => p.type === t.value));
	// "Find your programme" routes: only the audiences live programmes are for. Linkable as ?for=adults
	const audiences = AUDIENCES.filter((a) => programmes.some((p) => p.audience === a.value));
	// One filter at a time: either a type button or an audience route
	let filter = $state('all');
	let audience = $state('');
	const visible = $derived(
		programmes.filter((p) => (filter === 'all' || p.type === filter) && (!audience || p.audience === audience))
	);
	const currentAudience = $derived(audienceInfo(audience));
	const homeEd = programmes.filter((p) => p.type === 'home-education');

	onMount(() => {
		const params = new URL(location.href).searchParams;
		const t = params.get('type');
		const a = params.get('for');
		if (t && types.some((x) => x.value === t)) filter = t;
		else if (a && audiences.some((x) => x.value === a)) audience = a;
	});

	function updateUrl() {
		const url = new URL(location.href);
		if (filter === 'all') url.searchParams.delete('type');
		else url.searchParams.set('type', filter);
		if (audience) url.searchParams.set('for', audience);
		else url.searchParams.delete('for');
		url.hash = '';
		replaceState(url, {});
	}

	function choose(value: string) {
		filter = value;
		audience = '';
		updateUrl();
	}

	function chooseAudience(e: MouseEvent, value: string) {
		e.preventDefault();
		audience = value;
		filter = 'all';
		updateUrl();
		document.getElementById('programmes')?.scrollIntoView({ behavior: 'smooth' });
	}

	function showHomeEd(e: MouseEvent) {
		e.preventDefault();
		choose('home-education');
		document.getElementById('programmes')?.scrollIntoView({ behavior: 'smooth' });
	}
</script>

{#snippet icon(name: string, comingSoon: boolean)}
	<svg class="w-8 h-8 flex-shrink-0 {comingSoon ? 'text-gray-300' : 'text-brand-orange'}" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
		{#if name === 'pencil'}
			<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
		{:else if name === 'tent'}
			<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 2L2 19h20L12 2z" />
			<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 2v17" />
		{:else if name === 'lightbulb'}
			<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
		{:else if name === 'rocket'}
			<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
		{:else if name === 'sparkles'}
			<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
		{:else if name === 'map'}
			<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
		{:else if name === 'heart'}
			<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
		{:else if name === 'tools'}
			<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437" />
		{/if}
	</svg>
{/snippet}

<Seo
	title="Holiday Clubs, Workshops & Courses in Darlington - Hustle Hive"
	description="Holiday clubs, home-education courses, workshops and weekly courses in Darlington: hands-on STEM, creative and outdoor learning for young people and adults."
/>

<main class="bg-black min-h-screen pt-32 pb-20">
	<!-- Header -->
	<section class="max-w-6xl mx-auto px-5 mb-12">
		<Breadcrumbs trail={[{ label: 'Community & Youth' }]} />
		<h1 class="text-4xl md:text-5xl font-bold text-white mb-4">{programmesContent.communityTitle}</h1>
		<p class="text-lg md:text-xl text-gray-300 max-w-3xl mb-8">
			{programmesContent.communityIntro}
		</p>
		<div class="flex flex-col sm:flex-row gap-3">
			<a href={BOOKINGS_URL} target="_blank" rel="noopener noreferrer" class="inline-flex text-center justify-center items-center gap-2 px-6 py-3 bg-brand-orange hover:bg-brand-orange-dark text-black font-semibold rounded-lg transition-colors duration-200">
				Book a course
				<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
			</a>
			<a href="#programmes" class="inline-flex text-center justify-center items-center px-6 py-3 border border-stone-600 hover:border-brand-orange text-white font-semibold rounded-lg transition-colors duration-200">Our programmes</a>
		</div>

		{#if audiences.length > 1}
			<!-- Find your programme: one route per audience, each filters the programme list below -->
			<nav aria-labelledby="find-programme" class="mt-10">
				<h2 id="find-programme" class="text-brand-orange font-bold uppercase tracking-wider text-sm mb-3">Find your programme</h2>
				<ul class="grid md:grid-cols-3 rounded-2xl bg-stone-900/70 border border-stone-700/60 divide-y md:divide-y-0 md:divide-x divide-stone-700/60 overflow-hidden">
					{#each audiences as a}
						<li>
							<a
								href="?for={a.value}#programmes"
								onclick={(e) => chooseAudience(e, a.value)}
								class="group flex items-center gap-4 h-full px-4 py-4 md:px-5 md:py-5 hover:bg-stone-800/60 transition-colors duration-200"
							>
								<span class="w-12 h-12 rounded-xl bg-brand-orange/10 flex items-center justify-center flex-shrink-0" aria-hidden="true">
									<svg class="w-6 h-6 text-brand-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										{#if a.icon === 'rocket'}
											<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
										{:else if a.icon === 'graduation'}
											<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 14l9-5-9-5-9 5 9 5z" />
											<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
										{:else}
											<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
										{/if}
									</svg>
								</span>
								<span class="flex-1 min-w-0">
									<span class="block text-white font-semibold text-lg leading-snug group-hover:text-brand-orange transition-colors duration-200">{a.title}</span>
									<span class="block text-gray-300 leading-snug mt-0.5">{a.text}</span>
								</span>
								<svg class="w-5 h-5 text-gray-300 group-hover:text-brand-orange flex-shrink-0 transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
								</svg>
							</a>
						</li>
					{/each}
				</ul>
			</nav>
		{/if}

		{#if homeEd.length && programmesContent.homeEducation}
			<!-- Home education callout -->
			<div class="mt-10 rounded-2xl border border-emerald-400/40 bg-emerald-400/5 p-6 md:p-8 flex flex-col lg:flex-row lg:items-center gap-6">
				<div class="flex-1">
					<h2 class="text-2xl md:text-3xl font-bold text-white mb-2">{programmesContent.homeEducation.heading}</h2>
					<p class="text-gray-300 text-lg mb-3">{programmesContent.homeEducation.text}</p>
					<p class="text-gray-300">
						Home-education courses:
						{#each homeEd as p, i}<a href={p.href} class="text-emerald-300 font-semibold hover:underline">{p.title}</a>{i < homeEd.length - 2 ? ', ' : i === homeEd.length - 2 ? ' and ' : ''}{/each}
					</p>
				</div>
				<a href="?type=home-education#programmes" onclick={showHomeEd} class="inline-flex text-center justify-center items-center px-6 py-3 rounded-lg border border-emerald-400 text-emerald-300 hover:bg-emerald-400 hover:text-black font-semibold transition-colors duration-200 flex-shrink-0">
					Show home-education courses
				</a>
			</div>
		{/if}
	</section>

	<!-- Divider -->
	<div class="max-w-6xl mx-auto px-5">
		<div class="border-t border-stone-700/50 mb-12"></div>
	</div>

	<!-- Programme Cards Grid -->
	<section id="programmes" class="max-w-6xl mx-auto px-5 mb-20 scroll-mt-28">
		<h2 class="text-3xl md:text-4xl font-bold text-white mb-3">{programmesContent.title}</h2>
		<p class="text-lg text-gray-300 mb-6">{programmesContent.subtitle}</p>
		{#if types.length > 1}
			<div class="flex flex-wrap gap-2 mb-8" role="group" aria-label="Show programmes by type">
				{#each [{ value: 'all', plural: 'All' }, ...types] as t}
					{@const pressed = filter === t.value && (t.value !== 'all' || !audience)}
					<button
						type="button"
						onclick={() => choose(t.value)}
						aria-pressed={pressed}
						class="inline-flex items-center min-h-11 px-4 py-2 rounded-full border text-sm font-semibold transition-colors duration-200 {pressed
							? 'bg-brand-orange border-brand-orange text-black'
							: 'border-stone-600 text-gray-200 hover:border-brand-orange'}"
					>
						{t.plural}
					</button>
				{/each}
			</div>
		{/if}
		{#if currentAudience}
			<p class="flex flex-wrap items-center gap-x-3 gap-y-1 mb-6 text-gray-200">
				<span>Showing: <strong class="text-white">{currentAudience.title}</strong></span>
				<button type="button" onclick={() => choose('all')} class="text-brand-orange font-semibold hover:underline">Show all programmes</button>
			</p>
		{/if}
		<p class="sr-only" aria-live="polite">{visible.length} programme{visible.length === 1 ? '' : 's'} shown</p>
		<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
			{#each visible as programme (programme.href)}
				{#if programme.comingSoon}
					<div class="group relative rounded-2xl overflow-hidden bg-stone-900/50 border border-stone-700/50 backdrop-blur-sm flex flex-col h-full hover:border-brand-orange/50 transition-colors duration-300">
						<!-- Coming Soon Badge -->
						<div class="absolute top-4 right-4 z-20 px-3 py-1 bg-brand-orange text-black text-sm font-bold rounded-full">
							Coming Soon
						</div>

						<!-- Card Image -->
						<a href={programme.href} class="block h-48 overflow-hidden" tabindex="-1" aria-hidden="true">
							<img width="1200" height="800"
								src={programme.image}
								alt=""
								loading="lazy"
								class="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500 {programme.imagePosition || ''}"
							/>
						</a>

						<!-- Card Content -->
						<div class="p-6 bg-gradient-to-b from-stone-800/80 to-stone-900/90 flex-1 flex flex-col">
							<ProgrammeType type={programme.type ?? ''} size="sm" class="self-start mb-3" />
							<div class="flex items-center gap-3 mb-2">
								{@render icon(programme.icon, true)}
								<h3 class="text-xl md:text-2xl font-bold text-gray-300 group-hover:text-brand-orange uppercase tracking-wide transition-colors duration-200">
									<a href={programme.href}>{programme.title}</a>
								</h3>
							</div>

							<p class="text-gray-300 italic mb-4 flex-1">
								{programme.description}
							</p>
							<SubjectTags subjects={(programme as { subjects?: string[] }).subjects ?? []} size="sm" class="mb-5" />

							<div class="flex flex-wrap gap-3">
								<a
									href={contactHref(programme.interestSubject ?? 'general')}
									class="inline-flex items-center gap-2 px-5 py-2 bg-brand-orange hover:bg-brand-orange-dark text-black font-semibold rounded-lg transition-colors duration-200 w-fit"
								>
									Register interest
								</a>
								<a
									href={programme.href}
									class="inline-flex items-center gap-2 px-5 py-2 bg-stone-700/60 hover:bg-stone-600/60 text-white font-medium rounded-lg transition-colors duration-200 border border-stone-600/50 w-fit"
								>
									Find out more
								</a>
							</div>
						</div>
					</div>
				{:else}
					{@const external = isExternal(programme.href)}
					<a
						href={programme.href}
						target={external ? '_blank' : undefined}
						rel={external ? 'noopener noreferrer' : undefined}
						class="group relative rounded-2xl overflow-hidden bg-stone-900/50 border border-stone-700/50 backdrop-blur-sm flex flex-col h-full hover:border-brand-orange/50 transition-colors duration-300"
					>
						<!-- Optional label, e.g. "Dates to be confirmed" -->
						{#if programme.badge}
							<span class="absolute top-4 right-4 z-20 px-3 py-1 bg-brand-orange text-black text-sm font-bold rounded-full">
								{programme.badge}
							</span>
						{/if}

						<!-- Card Image (branded placeholder until a photo is set) -->
						<div class="relative h-48 overflow-hidden bg-stone-900">
							{#if programme.image}
								<img width="1200" height="800"
									src={programme.image}
									alt={programme.title}
									loading="lazy"
									class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 {programme.imagePosition || ''}"
								/>
							{:else}
								<div class="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-stone-800 via-stone-900 to-black">
									<div class="absolute inset-0 opacity-20" style="background-image: url('/images/honeycomb-pattern.svg'); background-size: 60px 60px;"></div>
									<img src="/images/hustlehive-logo-160.webp" alt="" width="146" height="160" class="relative h-20 w-auto opacity-60" />
								</div>
							{/if}
						</div>

						<!-- Card Content -->
						<div class="p-6 bg-gradient-to-b from-stone-800/80 to-stone-900/90 flex-1 flex flex-col">
							<ProgrammeType type={programme.type ?? ''} size="sm" class="self-start mb-3" />
							<div class="flex items-center gap-3 mb-2">
								{@render icon(programme.icon, false)}
								<h3 class="text-xl md:text-2xl font-bold text-brand-orange uppercase tracking-wide">
									{programme.title}
								</h3>
							</div>

							<p class="text-gray-300 italic mb-4 flex-1">
								{programme.description}
							</p>
							<SubjectTags subjects={(programme as { subjects?: string[] }).subjects ?? []} size="sm" class="mb-5" />

							<span class="inline-flex items-center gap-2 px-5 py-2 bg-stone-700/60 group-hover:bg-stone-600/60 text-white font-medium rounded-lg transition-colors duration-200 border border-stone-600/50 w-fit">
								{programme.buttonLabel || 'Find out more'}
								{#if external}
									<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
										<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
									</svg>
								{:else}
									<svg class="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
										<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
									</svg>
								{/if}
							</span>
						</div>
					</a>
				{/if}
			{/each}
		</div>
	</section>

	<!-- Holiday clubs, workshops & courses -->
	<section id="events" class="max-w-6xl mx-auto px-5 mb-12 scroll-mt-28">
		<div class="rounded-2xl bg-brand-orange/10 border border-brand-orange/40 p-6 md:p-10 flex flex-col lg:flex-row lg:items-center gap-6">
			<div class="flex-1">
				<h2 class="text-3xl font-bold text-white mb-3">Holiday clubs, workshops &amp; courses</h2>
				<p class="text-gray-300 text-lg">See what's coming up, check availability and book a place online.</p>
			</div>
			<a href={BOOKINGS_URL} target="_blank" rel="noopener noreferrer" class="inline-flex text-center justify-center items-center gap-2 px-6 py-3 bg-brand-orange hover:bg-brand-orange-dark text-black font-semibold rounded-lg transition-colors duration-200 flex-shrink-0">
				See dates &amp; book
				<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
			</a>
		</div>
	</section>

	<!-- Questions from parents (edit in parent-faqs.json / the CMS) -->
	<FaqSection id="faqs" {...parentFaqs.community} class="mb-16" />

	<!-- Community contact -->
	<section id="contact" class="max-w-6xl mx-auto px-5 scroll-mt-28">
		<div class="rounded-2xl bg-stone-900/60 border border-stone-700/50 p-6 md:p-10 flex flex-col lg:flex-row lg:items-center gap-6">
			<div class="flex-1">
				<h2 class="text-3xl font-bold text-white mb-3">Get in touch</h2>
				<p class="text-gray-300 text-lg">Questions about a programme, a holiday club, or getting involved? We'd love to hear from you.</p>
			</div>
			<a href={contactHref('general')} class="inline-flex text-center justify-center px-6 py-3 border border-stone-600 hover:border-brand-orange text-white font-semibold rounded-lg transition-colors duration-200 flex-shrink-0">Contact us</a>
		</div>
	</section>
</main>
