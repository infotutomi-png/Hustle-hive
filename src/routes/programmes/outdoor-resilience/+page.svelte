<script lang="ts">
	import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';
	import MoreProgrammes from '$lib/components/MoreProgrammes.svelte';
	// Outdoor Resilience & Mentoring: free for schools, with places paid for by sponsorship (Hive Unlocked, "places" model).
	// Funding, groups and contributions: src/lib/content/funding.json (CMS: Hive Unlocked funding → Outdoor Resilience & Mentoring).
	// Sponsor names, logos and links: the Hive Heroes list (CMS: Sponsors Page → Supporters).
	import Seo from '$lib/components/Seo.svelte';
	import SubjectTags from '$lib/components/SubjectTags.svelte';
	import ProgrammeType from '$lib/components/ProgrammeType.svelte';
	import PlacesTracker from '$lib/components/PlacesTracker.svelte';
	import ProgrammeHeroes from '$lib/components/ProgrammeHeroes.svelte';
	import SponsorImpact from '$lib/components/SponsorImpact.svelte';
	import CourseSchema from '$lib/components/CourseSchema.svelte';
	import JumpTo from '$lib/components/JumpTo.svelte';
	import { getFunding } from '$lib/funding';
	import { iconPaths } from '$lib/icons';

	const funding = getFunding('outdoor-mentoring')!;
	const groupSize = funding.active?.learners ?? 6;

	const nominateHref = `/contact?subject=outdoor-resilience&message=${encodeURIComponent(
		'Hello, our school would like to nominate students for an Outdoor Resilience day.\n\nSchool:\nNumber of students (up to 2):\nYear groups:'
	)}#contact-form`;
	const sponsorHref = '#sponsor';
	const seoDescription =
		'Free outdoor resilience days for young people in Years 5 to 11, nominated by their school and paid for by local sponsors, with mentoring support afterwards.';

	const whoText = 'Each school can nominate up to 2 students in Years 5 to 11.';

	const facts = ['Years 5 to 11', 'A full day outdoors', `Small group of up to ${groupSize}`, 'Up to 2 students per school', 'Free for schools', 'Mentoring support afterwards'];

	const jumpLinks = [
		{ href: '#funding', label: 'Funded places' },
		{ href: '#how', label: 'How it works' },
		{ href: '#gain', label: 'What they gain' },
		{ href: '#sponsor', label: 'Sponsor' },
		{ href: '#interest', label: 'Nominate students' }
	];

	const steps = [
		{ title: 'Nominate', text: 'A school nominates up to two young people who would really benefit from a day like this.' },
		{ title: 'We confirm a place', text: 'We only offer places that are already funded, so there is never a cost to the school.' },
		{ title: 'A day outdoors', text: `A full day in a small group of up to ${groupSize}, led by our qualified outdoor team.` },
		{ title: 'Support afterwards', text: 'Mentoring and ongoing support carry on after the day is done.' }
	];

	const gains = [
		{ title: 'Confidence and resilience', text: 'trying new things and finding out what they can do' },
		{ title: 'Wellbeing', text: 'time outdoors, away from everyday pressures' },
		{ title: 'Soft skills', text: 'teamwork, communication and problem-solving' },
		{ title: 'An AQA certificated award', text: 'something to put on their CV' },
		{ title: 'Someone in their corner', text: 'support that carries on after the day' }
	];
</script>

<Seo
	title="Outdoor Resilience Days, Free for Schools - Hustle Hive"
	description={seoDescription}
	image="/og/outdoor-resilience.jpg"
	imageAlt="Gavin Copland from Hustle Hive with two young people and their rucksacks on a sunny countryside walk"
/>
<CourseSchema name="Outdoor Resilience & Mentoring" description={seoDescription} ages="9-16" price={0} />

{#snippet tick()}
	<span class="w-6 h-6 bg-brand-orange/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" aria-hidden="true">
		<svg class="w-4 h-4 text-brand-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
	</span>
{/snippet}

<main class="bg-black min-h-screen pt-32 pb-20">
	<!-- Header -->
	<section class="max-w-6xl mx-auto px-5 mb-14">
		<Breadcrumbs trail={[{ label: 'Community & Youth', href: '/community' }, { label: 'Outdoor Resilience & Mentoring' }]} />
		<div class="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
			<div>
				<ProgrammeType class="mb-4" />
				<h1 class="text-4xl md:text-6xl lg:text-5xl xl:text-6xl font-bold text-white mb-3">Outdoor Resilience &amp; Mentoring</h1>
				<p class="text-2xl md:text-3xl font-bold text-brand-orange leading-tight mb-5">Fresh air. New confidence. Someone in their corner.</p>
				<p class="text-gray-300 text-lg leading-relaxed mb-6">
					A full day outdoors for young people who would otherwise miss out, building confidence, wellbeing and resilience, with mentoring support afterwards. Schools nominate the young people. Our sponsors pay for every place.
				</p>
				<ul class="flex flex-wrap gap-2 mb-6">
					{#each facts as fact}
						<li class="px-3.5 py-1.5 rounded-full border border-stone-600 text-gray-200 text-sm font-medium">{fact}</li>
					{/each}
				</ul>
				<SubjectTags class="mb-7" />
				<div class="flex flex-col sm:flex-row gap-3">
					<a href={nominateHref} class="inline-flex text-center justify-center items-center gap-2 px-7 py-4 bg-brand-orange hover:bg-brand-orange-dark text-black font-semibold rounded-lg transition-colors duration-200 text-lg">
						Nominate students
					</a>
					<a href={sponsorHref} class="inline-flex text-center justify-center items-center gap-2 px-7 py-4 border border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-black font-semibold rounded-lg transition-colors duration-200 text-lg">
						Become a sponsor
					</a>
				</div>
			</div>
			<img
				src="/images/outdoor-resilience-walk.webp"
				alt="Gavin Copland from Hustle Hive with two young people and their rucksacks on a sunny countryside walk"
				width="1145"
				height="859"
				fetchpriority="high"
				class="w-full h-auto aspect-[4/3] object-cover rounded-2xl border border-stone-700/50"
			/>
		</div>
	</section>

	<JumpTo links={jumpLinks} class="max-w-6xl mx-auto px-5 -mt-4 mb-12 md:mb-14" />

	<div class="max-w-6xl mx-auto px-5 space-y-14 md:space-y-20">
		<!-- Hive Unlocked: funded places -->
		<section aria-labelledby="funding" class="max-w-3xl mx-auto">
			<PlacesTracker {funding} {sponsorHref} {nominateHref} {whoText} />
			<ProgrammeHeroes programmeId="outdoor-mentoring" programmeName="Outdoor Resilience" variant="row" {sponsorHref} />
		</section>

		<!-- Why we do this -->
		<section aria-labelledby="why" class="relative overflow-hidden rounded-2xl border border-brand-orange/40 bg-gradient-to-br from-brand-orange/20 via-stone-900 to-black p-6 md:p-10">
			<div class="absolute inset-0 opacity-10" style="background-image: url('/images/honeycomb-pattern.svg'); background-size: 60px 60px;" aria-hidden="true"></div>
			<div class="relative max-w-3xl">
				<p class="text-brand-orange font-bold uppercase tracking-wider text-sm mb-2">Why we do this</p>
				<h2 id="why" class="scroll-mt-28 text-3xl md:text-4xl font-bold text-white mb-4">The top of Roseberry Topping</h2>
				<p class="text-gray-200 text-lg leading-relaxed">
					One young man we work with had lived in the shadow of Roseberry Topping his whole life and never once been up it. No car to get there, no one to climb it with, no one to show him where to start. A few weeks into one of our courses, we stood on the top together.
				</p>
			</div>
		</section>

		<!-- How it works -->
		<section aria-labelledby="how">
			<h2 id="how" class="scroll-mt-28 text-2xl md:text-3xl font-bold text-white mb-3">How it works for schools</h2>
			<p class="text-gray-300 text-lg leading-relaxed max-w-3xl mb-6">{whoText} There's nothing to pay: just tell us who would benefit.</p>
			<ol class="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
				{#each steps as step, i}
					<li class="flex items-start gap-3">
						<span class="w-8 h-8 rounded-full bg-brand-orange text-black font-bold flex items-center justify-center flex-shrink-0" aria-hidden="true">{i + 1}</span>
						<div>
							<h3 class="text-white font-bold">{step.title}</h3>
							<p class="text-gray-300">{step.text}</p>
						</div>
					</li>
				{/each}
			</ol>
		</section>

		<!-- What they gain, and safe hands -->
		<div class="grid md:grid-cols-2 gap-12">
			<section aria-labelledby="gain">
				<h2 id="gain" class="scroll-mt-28 text-2xl md:text-3xl font-bold text-white mb-5">What young people gain</h2>
				<ul class="space-y-4">
					{#each gains as g}
						<li class="flex items-start gap-3">
							{@render tick()}
							<p class="text-gray-300"><strong class="text-white">{g.title}:</strong> {g.text}</p>
						</li>
					{/each}
				</ul>
			</section>
			<section aria-labelledby="safe" class="rounded-2xl bg-stone-900/50 border border-stone-700/50 p-6 md:p-8 self-start">
				<div class="flex items-center gap-3 mb-4">
					<span class="w-11 h-11 rounded-full bg-brand-orange/20 flex items-center justify-center flex-shrink-0" aria-hidden="true">
						<svg class="w-6 h-6 text-brand-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							{#each iconPaths('heart') as d}<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" {d} />{/each}
						</svg>
					</span>
					<h2 id="safe" class="text-2xl md:text-3xl font-bold text-white">Safe hands</h2>
				</div>
				<p class="text-gray-300 text-lg leading-relaxed">
					Our outdoor work is led by our qualified team, including Gavin Copland: Mountain Leader, Designated Safeguarding Lead and outdoor first aider. All our leaders are DBS-checked, and every activity is risk assessed.
				</p>
			</section>
		</div>

		<SponsorImpact {funding} benefits={funding.benefits ?? []} inKind="outdoor kit, transport or food for the day" />

		<ProgrammeHeroes
			programmeId="outdoor-mentoring"
			programmeName="Outdoor Resilience"
			{sponsorHref}
			text="These businesses and supporters pay for every place, so young people get a day outdoors they would otherwise miss."
		/>

		<!-- Nominate -->
		<section aria-labelledby="interest" class="rounded-2xl bg-stone-900/50 border border-brand-orange/40 p-6 md:p-8">
			<h2 id="interest" class="scroll-mt-28 text-2xl md:text-3xl font-bold text-white mb-3">Nominate students</h2>
			<p class="text-gray-300 text-lg leading-relaxed mb-6 max-w-3xl">
				{whoText} Places are free: every one is paid for by sponsorship. Send us a message and we'll be in touch to arrange a date. Please don't include students' names or personal details in your first message.
			</p>
			<a href={nominateHref} class="inline-flex text-center justify-center items-center px-7 py-4 bg-brand-orange hover:bg-brand-orange-dark text-black font-semibold rounded-lg transition-colors duration-200 text-lg">
				Nominate students
			</a>
		</section>

		<MoreProgrammes />
	</div>
</main>
