<script lang="ts">
	import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';
	import MoreProgrammes from '$lib/components/MoreProgrammes.svelte';
	// ECO//FUTURE: programme page with Hive Unlocked community funding.
	// Funding figures, cohorts and contributions: src/lib/content/funding.json (CMS: Hive Unlocked funding).
	// Sponsor logos and links: the Hive Heroes list (CMS: Sponsors Page → Supporters).
	import Seo from '$lib/components/Seo.svelte';
	import SubjectTags from '$lib/components/SubjectTags.svelte';
	import ProgrammeType from '$lib/components/ProgrammeType.svelte';
	import FundingTracker from '$lib/components/FundingTracker.svelte';
	import ProgrammeHeroes from '$lib/components/ProgrammeHeroes.svelte';
	import SponsorImpact from '$lib/components/SponsorImpact.svelte';
	import { getFunding } from '$lib/funding';
	import { iconPaths } from '$lib/icons';
	import CourseSchema from '$lib/components/CourseSchema.svelte';
	import JumpTo from '$lib/components/JumpTo.svelte';
	import ShowAll from '$lib/components/ShowAll.svelte';
	import { folded } from '$lib/showMore';

	const funding = getFunding('eco-future')!;
	const cohort = funding.active;

	const interestHref = `/contact?subject=eco-future&message=${encodeURIComponent(
		"Hello, I'd like to register interest in ECO//FUTURE. I understand the final price will be confirmed before I book."
	)}#contact-form`;
	const sponsorHref = '#sponsor';
	const seoDescription =
		'Seven weekly sessions in Darlington: home-educated young people design a sustainable home from a client brief and build it as a scale model.';

	const jumpLinks = [
		{ href: '#funding', label: 'Price & funding' },
		{ href: '#journey', label: "What they'll do" },
		{ href: '#features', label: 'Eco features' },
		{ href: '#showcase', label: 'Final showcase' },
		{ href: '#sponsor', label: 'Sponsor' },
		{ href: '#interest', label: 'Register interest' }
	];

	// Phones show the first few steps until "Show all" is pressed
	let allSteps = $state(false);

	const facts = [
		'Ages 8–14',
		`${funding.weeks} weekly sessions`,
		'2 hours each week',
		`Small group of ${cohort?.learners ?? 10}`,
		'Home-educated young people',
		'Our Darlington workshop'
	];

	const steps = [
		{ title: 'Meet the client', text: 'Read the brief, work out what the family needs and sketch early ideas.' },
		{ title: 'Investigate', text: 'Explore sunlight and shade, estimate rainwater collection and test insulation.' },
		{ title: 'Draw to scale', text: 'Turn full-size measurements into a labelled floor plan.' },
		{ title: 'Design for 3D printing', text: 'Design one part of the home, such as a rainwater tank or planter, which our staff print.' },
		{ title: 'Build the home', text: 'Measure, cut and assemble a foam-board scale model with its sustainable features.' },
		{ title: 'Present to the client', text: 'Show the finished home and explain the decisions behind it.' }
	];

	const features = [
		{ icon: 'sun', title: 'Solar panels', text: 'Explore how sunlight and shade affect a roof, then decide where panels will work best.' },
		{ icon: 'drop', title: 'Rainwater', text: 'Estimate how much rain the roof could collect, and plan how the home will use it.' },
		{ icon: 'home', title: 'Insulation and comfort', text: 'Test insulation options to keep the home comfortable through the seasons.' },
		{ icon: 'box', title: 'A 3D-printed part', text: 'Design one component for the model, which our staff 3D print.' }
	];

	const growth = [
		{ title: 'Confidence', text: 'presenting their ideas to a client and answering questions' },
		{ title: 'Creativity', text: 'designing a home of their own from a real brief' },
		{ title: 'Practical skills', text: 'measuring, scale drawing, digital design and model making' },
		{ title: 'Environmental awareness', text: 'understanding how homes can use less energy and water' }
	];

	const support = [
		{ title: 'A small group', text: `just ${cohort?.learners ?? 10} learners, so everyone gets attention and help when they need it` },
		{ title: 'Guided step by step', text: 'from the first sketch to the digital design and the finished model' },
		{ title: 'Everything provided', text: 'materials and equipment are included' }
	];
</script>

<Seo
	title="ECO//FUTURE Home Education Course in Darlington - Hustle Hive"
	description={seoDescription}
	image="/og/eco-future.jpg"
	imageAlt="Scale model homes with a solar panel and rainwater butt beside a floor plan"
/>

<CourseSchema
	name="ECO//FUTURE"
	description={seoDescription}
	ages="8-14"
	weeks={funding.weeks}
	hoursPerSession={2}
	price={cohort?.priceConfirmed ? cohort.price : undefined}
/>

{#snippet tick()}
	<span class="w-6 h-6 bg-brand-orange/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" aria-hidden="true">
		<svg class="w-4 h-4 text-brand-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
	</span>
{/snippet}

<main class="bg-black min-h-screen pt-32 pb-20">
	<!-- Header -->
	<section class="max-w-6xl mx-auto px-5 mb-14">
		<Breadcrumbs trail={[{ label: 'Community & Youth', href: '/community' }, { label: 'ECO//FUTURE' }]} />
		<div class="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
			<div>
				<ProgrammeType class="mb-4" />
				<h1 class="text-4xl md:text-6xl lg:text-5xl xl:text-6xl font-bold text-white mb-3">ECO//FUTURE</h1>
				<p class="text-2xl md:text-3xl font-bold text-brand-orange leading-tight mb-5">Small designers. Big ideas. A greener future.</p>
				<p class="text-gray-300 text-lg leading-relaxed mb-6">
					Young people design a sustainable home for a real client brief, then build it as a scale model and present it at a final showcase.
				</p>
				<ul class="flex flex-wrap gap-2 mb-6">
					{#each facts as fact}
						<li class="px-3.5 py-1.5 rounded-full border border-stone-600 text-gray-200 text-sm font-medium">{fact}</li>
					{/each}
				</ul>
				<SubjectTags class="mb-7" />
				<div class="flex flex-col sm:flex-row gap-3">
					<a href={interestHref} class="inline-flex text-center justify-center items-center gap-2 px-7 py-4 bg-brand-orange hover:bg-brand-orange-dark text-black font-semibold rounded-lg transition-colors duration-200 text-lg">
						Register your interest
					</a>
					<a href={sponsorHref} class="inline-flex text-center justify-center items-center gap-2 px-7 py-4 border border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-black font-semibold rounded-lg transition-colors duration-200 text-lg">
						Become a sponsor
					</a>
				</div>
			</div>
			<img
				src="/images/eco-future-models.webp"
				alt="Scale model homes made from card and foam board, one with a solar panel and a rainwater butt, beside a hand-drawn floor plan"
				width="1200"
				height="800"
				fetchpriority="high"
				class="w-full h-auto aspect-[3/2] object-cover rounded-2xl border border-stone-700/50"
			/>
		</div>
	</section>

	<JumpTo links={jumpLinks} class="max-w-6xl mx-auto px-5 -mt-4 mb-12 md:mb-14" />

	<div class="max-w-6xl mx-auto px-5 space-y-14 md:space-y-20">
		<!-- Hive Unlocked funding -->
		<section aria-labelledby="funding" class="max-w-3xl mx-auto">
			<FundingTracker {funding} {sponsorHref} {interestHref} />
			<ProgrammeHeroes programmeId="eco-future" programmeName="ECO//FUTURE" variant="row" {sponsorHref} />
		</section>

		<!-- What they design and build -->
		<section aria-labelledby="journey">
			<h2 id="journey" class="scroll-mt-28 text-2xl md:text-3xl font-bold text-white mb-3">What learners design, build and achieve</h2>
			<p class="text-gray-300 text-lg leading-relaxed max-w-3xl mb-6">
				A family of four needs a home that is comfortable, affordable and kind to the planet. Learners get a plot, a model budget and a list of rooms, then decide how the home will work.
			</p>
			<ol class="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
				{#each steps as step, i}
					<li class="flex items-start gap-3 {folded(i, 3, allSteps, 'md', 'flex')}">
						<span class="w-8 h-8 rounded-full bg-brand-orange text-black font-bold flex items-center justify-center flex-shrink-0" aria-hidden="true">{i + 1}</span>
						<div>
							<h3 class="text-white font-bold">{step.title}</h3>
							<p class="text-gray-300">{step.text}</p>
						</div>
					</li>
				{/each}
			</ol>
			<ShowAll bind:open={allSteps} total={steps.length} noun="steps" />
		</section>

		<!-- Sustainable features -->
		<section aria-labelledby="features">
			<h2 id="features" class="scroll-mt-28 text-2xl md:text-3xl font-bold text-white mb-3">Sustainable design, investigated by learners</h2>
			<p class="text-gray-300 text-lg leading-relaxed max-w-3xl mb-6">Learners don't just add eco features for show. They investigate each one and use what they find to shape their design.</p>
			<ul class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
				{#each features as f}
					<li class="rounded-2xl bg-stone-900/50 border border-stone-700/50 p-5 flex sm:block gap-4">
						<span class="w-11 h-11 rounded-full bg-brand-orange/20 flex items-center justify-center flex-shrink-0 sm:mb-3" aria-hidden="true">
							<svg class="w-6 h-6 text-brand-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								{#each iconPaths(f.icon) as d}<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" {d} />{/each}
							</svg>
						</span>
						<div>
							<h3 class="text-lg font-bold text-white mb-1">{f.title}</h3>
							<p class="text-gray-300 text-sm leading-relaxed">{f.text}</p>
						</div>
					</li>
				{/each}
			</ul>
		</section>

		<!-- Growth and support -->
		<div class="grid md:grid-cols-2 gap-12">
			<section aria-labelledby="growth">
				<h2 id="growth" class="text-2xl md:text-3xl font-bold text-white mb-5">More than a model</h2>
				<ul class="space-y-4">
					{#each growth as g}
						<li class="flex items-start gap-3">
							{@render tick()}
							<p class="text-gray-300"><strong class="text-white">{g.title}:</strong> {g.text}</p>
						</li>
					{/each}
				</ul>
			</section>
			<section aria-labelledby="support">
				<h2 id="support" class="text-2xl md:text-3xl font-bold text-white mb-5">A supportive place to learn</h2>
				<ul class="space-y-4">
					{#each support as s}
						<li class="flex items-start gap-3">
							{@render tick()}
							<p class="text-gray-300"><strong class="text-white">{s.title}:</strong> {s.text}</p>
						</li>
					{/each}
				</ul>
			</section>
		</div>

		<!-- Showcase -->
		<section aria-labelledby="showcase" class="relative overflow-hidden rounded-2xl border border-brand-orange/40 bg-gradient-to-br from-brand-orange/25 via-stone-900 to-black p-6 md:p-10">
			<div class="absolute inset-0 opacity-10" style="background-image: url('/images/honeycomb-pattern.svg'); background-size: 60px 60px;" aria-hidden="true"></div>
			<div class="relative max-w-3xl">
				<p class="text-brand-orange font-bold uppercase tracking-wider text-sm mb-2">The big finish</p>
				<h2 id="showcase" class="scroll-mt-28 text-3xl md:text-4xl font-bold text-white mb-4">The final showcase</h2>
				<p class="text-gray-200 text-lg leading-relaxed mb-5">
					Every learner presents their finished home to the client: the scale model, the floor plan and the thinking behind it. Where did the solar panels go, and why? How much rain could the roof collect? It's their moment to show what they've made.
				</p>
				<p class="flex items-start gap-3 rounded-xl bg-black/40 border border-stone-700/60 px-4 py-3 text-gray-200">
					<svg class="w-6 h-6 text-brand-orange flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
						{#each iconPaths('trophy') as d}<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" {d} />{/each}
					</svg>
					<span>Learners can work towards an <strong class="text-white">AQA Unit Award Scheme</strong> certificate, subject to unit validation and achieving the required outcomes.</span>
				</p>
			</div>
		</section>

		<SponsorImpact {funding} benefits={funding.benefits ?? []} />

		<ProgrammeHeroes programmeId="eco-future" programmeName="ECO//FUTURE" {sponsorHref} />

		<!-- Register interest -->
		<section aria-labelledby="interest" class="rounded-2xl bg-stone-900/50 border border-stone-700/50 p-6 md:p-8">
			<h2 id="interest" class="scroll-mt-28 text-2xl md:text-3xl font-bold text-white mb-3">Interested for your child?</h2>
			<p class="text-gray-300 text-lg leading-relaxed mb-6 max-w-3xl">
				Registering interest is free and there's nothing to pay now. As sponsorship comes in, the price can keep falling. We'll confirm the dates and the final price before you book.
			</p>
			<a href={interestHref} class="w-full sm:w-auto text-center inline-flex justify-center items-center px-7 py-4 bg-brand-orange hover:bg-brand-orange-dark text-black font-semibold rounded-lg transition-colors duration-200 text-lg">
				Register your interest
			</a>
		</section>

		<MoreProgrammes />
	</div>
</main>
