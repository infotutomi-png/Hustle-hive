<script lang="ts">
	import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';
	import MoreProgrammes from '$lib/components/MoreProgrammes.svelte';
	// Creatureverse: Rift Battles: programme page with Hive Unlocked community funding.
	// Funding figures, cohorts and contributions: src/lib/content/funding.json (CMS: Hive Unlocked funding).
	// Sponsor logos and links: the Hive Heroes list (CMS: Sponsors Page → Supporters).
	import Seo from '$lib/components/Seo.svelte';
	import SubjectTags from '$lib/components/SubjectTags.svelte';
	import ProgrammeType from '$lib/components/ProgrammeType.svelte';
	import FundingTracker from '$lib/components/FundingTracker.svelte';
	import ProgrammeHeroes from '$lib/components/ProgrammeHeroes.svelte';
	import SponsorImpact from '$lib/components/SponsorImpact.svelte';
	import ModelViewer from '$lib/components/ModelViewer.svelte';
	import { getFunding } from '$lib/funding';
	import { iconPaths } from '$lib/icons';
	import CourseSchema from '$lib/components/CourseSchema.svelte';
	import JumpTo from '$lib/components/JumpTo.svelte';
	import ShowAll from '$lib/components/ShowAll.svelte';
	import { folded } from '$lib/showMore';

	const funding = getFunding('creatureverse')!;
	const cohort = funding.active;

	const interestHref = `/contact?subject=creatureverse&message=${encodeURIComponent(
		"Hello, I'd like to register interest in Creatureverse: Rift Battles. I understand the final price will be confirmed before I book."
	)}#contact-form`;
	const sponsorHref = '#sponsor';
	const seoDescription =
		'Young people in Darlington design a creature, 3D print and paint it, make its trading card, then battle in our Rift Battles tournament.';

	const jumpLinks = [
		{ href: '#funding', label: 'Price & funding' },
		{ href: '#journey', label: "What they'll do" },
		{ href: '#features', label: 'The system' },
		{ href: '#tournament', label: 'Tournament' },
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
		{ title: 'Imagine and design', text: 'Sketch an original creature and develop its personality and characteristics.' },
		{ title: 'Create a 3D model', text: 'Turn the design into a digital model, using AI design tools.' },
		{ title: '3D print it', text: 'Watch the creature come to life on our 3D printers.' },
		{ title: 'Paint and personalise', text: 'Add colour, detail and finishing touches.' },
		{ title: 'Design the trading card', text: 'Artwork, battle stats and a special ability.' },
		{ title: 'Create collector packaging', text: 'Branding and product design that make it a genuine collectible.' },
		{ title: 'Enter the Rift', text: 'Battle with the finished cards, building up to the final tournament.' }
	];

	const features = [
		{ icon: 'sparkles', title: 'Creature Generator', text: 'Every child gets their own creature identity: a unique name, elemental type, collector number, rarity, battle stats and a special ability.' },
		{ icon: 'cards', title: 'The Collection', text: 'Our digital registry records every creature made on the programme, and the finished cards and figures earn a place in the Creatureverse Hall of Fame.' },
		{ icon: 'bolt', title: 'Rift Battles Arena', text: 'Players battle with their physical cards while the arena tracks health, attack, defence, elemental advantages and special abilities.' },
		{ icon: 'trophy', title: 'The Tournament', text: 'Knockout battles build to a final, with every match tracked until one creature is crowned Rift Battles Champion.' }
	];

	const growth = [
		{ title: 'Creativity and design', text: 'drawing, character design and product design' },
		{ title: 'Digital skills', text: '3D modelling, 3D printing, graphic design and using AI tools' },
		{ title: 'Strategic thinking', text: 'battles reward how you play, not just who has the rarest card' },
		{ title: 'Confidence and teamwork', text: 'communicating, working together and solving problems' },
		{ title: 'Something to keep', text: 'their own creature, trading card and collector box' }
	];

	const support = [
		{ title: 'A small group', text: `just ${cohort?.learners ?? 10} learners, a supportive space to explore their interests and make friends` },
		{ title: 'A different way to learn', text: 'for young people who find traditional classroom learning challenging' },
		{ title: 'Start to finish', text: 'learners see a whole project through, from first sketch to finished collectible' },
		{ title: 'Everything provided', text: 'materials and equipment are included' }
	];
</script>

<Seo
	title="Creatureverse: 3D Printing Course in Darlington - Hustle Hive"
	description={seoDescription}
	image="/og/creatureverse.jpg"
	imageAlt="Creatureverse 3D-printed creatures, collector boxes and trading cards"
/>

<CourseSchema
	name="Creatureverse: Rift Battles"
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
		<Breadcrumbs trail={[{ label: 'Community & Youth', href: '/community' }, { label: 'Creatureverse: Rift Battles' }]} />
		<div class="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
			<div>
				<ProgrammeType class="mb-4" />
				<h1 class="text-4xl md:text-6xl lg:text-5xl xl:text-6xl font-bold text-white mb-3">Creatureverse: Rift Battles</h1>
				<p class="text-2xl md:text-3xl font-bold text-brand-orange leading-tight mb-5">Imagine it. Design it. Create it. Battle it.</p>
				<p class="text-gray-300 text-lg leading-relaxed mb-6">
					Young people design their own creature, turn it into a 3D-printed collectible, create its trading card, then take it into battle. They don't just collect: they become the creators.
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
				src="/images/creatureverse-collectibles.webp"
				alt="Creatureverse creatures at every stage: a hand-drawn sketch, a 3D model on a laptop, painted 3D-printed figures, boxed collectibles and trading cards"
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
			<ProgrammeHeroes programmeId="creatureverse" programmeName="Creatureverse" variant="row" {sponsorHref} />
		</section>

		<!-- Journey -->
		<section aria-labelledby="journey">
			<h2 id="journey" class="scroll-mt-28 text-2xl md:text-3xl font-bold text-white mb-3">From imagination to reality</h2>
			<p class="text-gray-300 text-lg leading-relaxed max-w-3xl mb-6">
				Drawing, 3D design and printing, trading cards and our own battle game, all in one programme. Every learner leaves with a creature that is truly theirs.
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

		<!-- 3D model -->
		<section aria-labelledby="model" class="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
			<div class="md:order-2">
				<ModelViewer
					src="/models/emberclaw-lava-lizard.glb"
					alt="Emberclaw the Lava Lizard, a 3D Creatureverse creature with fiery orange spikes and lava-cracked scales"
				/>
			</div>
			<div>
				<h2 id="model" class="text-2xl md:text-3xl font-bold text-white mb-4">Meet Emberclaw the Lava Lizard</h2>
				<div class="space-y-4 text-gray-300 text-lg leading-relaxed">
					<p>Every Creatureverse creature starts as an idea on paper. This is Emberclaw, an example creature designed and modelled in 3D, just like the ones young people create on the programme.</p>
					<p>Spin it round to see it from every angle. On many phones you can also place it in the room in front of you.</p>
				</div>
				<p class="mt-5 inline-flex items-center gap-2 text-sm text-gray-300">
					<svg class="w-5 h-5 text-brand-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
					Drag to spin, pinch or scroll to zoom
				</p>
			</div>
		</section>

		<!-- The Creatureverse system -->
		<section aria-labelledby="features">
			<div class="flex flex-col md:flex-row md:items-center gap-8 md:gap-12 mb-8">
				<div class="flex-1">
					<h2 id="features" class="scroll-mt-28 text-2xl md:text-3xl font-bold text-white mb-4">Powered by our own Creatureverse system</h2>
					<p class="text-gray-300 text-lg leading-relaxed max-w-3xl mb-5">
						We've built our own creature generator, digital collection and battle arena, so every creature has its own identity and every battle counts.
					</p>
					<p class="inline-flex items-center gap-2 px-4 py-2 rounded-2xl sm:rounded-full bg-brand-orange/10 border border-brand-orange/40 text-white font-semibold">
						<svg class="w-5 h-5 text-brand-orange flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
							{#each iconPaths('star') as d}<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" {d} />{/each}
						</svg>
						Rift Origins: 120 unique creatures to discover, including rare holographic editions
					</p>
				</div>
				<figure class="flex-shrink-0 mx-auto md:mx-0 w-40 sm:w-60 md:w-64 text-center">
					<img
						src="/images/creatureverse-card-back.webp"
						alt="The Creatureverse: Rift Battles card back: a dragon silhouette and glowing crystal over a purple rift, with leaf, fire, water and crystal symbols in the corners"
						width="560"
						height="814"
						loading="lazy"
						class="w-full h-auto rounded-[16px] md:rotate-3 hover:rotate-0 transition-transform duration-300 shadow-[0_0_40px_rgba(147,51,234,0.45)]"
					/>
					<figcaption class="text-gray-300 text-sm mt-4 leading-snug">The Creatureverse: Rift Battles card back. Every creature our learners design gets its own card in the game.</figcaption>
				</figure>
			</div>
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
				<h2 id="growth" class="text-2xl md:text-3xl font-bold text-white mb-5">More than just a game</h2>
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

		<!-- Tournament -->
		<section aria-labelledby="tournament" class="relative overflow-hidden rounded-2xl border border-purple-400/40 bg-gradient-to-br from-purple-700/30 via-stone-900 to-black p-6 md:p-10">
			<div class="absolute inset-0 opacity-10" style="background-image: url('/images/honeycomb-pattern.svg'); background-size: 60px 60px;" aria-hidden="true"></div>
			<div class="relative max-w-3xl">
				<p class="text-brand-orange font-bold uppercase tracking-wider text-sm mb-2">The big finish</p>
				<h2 id="tournament" class="scroll-mt-28 text-3xl md:text-4xl font-bold text-white mb-4">The Rift Battles tournament</h2>
				<p class="text-gray-200 text-lg leading-relaxed mb-5">
					Everything builds to the final tournament. Knockout battles, every match tracked in the arena, trophies and prizes, until one creature is crowned Rift Battles Champion. Timing your Rift Power is everything.
				</p>
				<p class="flex items-start gap-3 rounded-xl bg-black/40 border border-stone-700/60 px-4 py-3 text-gray-200">
					<svg class="w-6 h-6 text-brand-orange flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
						{#each iconPaths('trophy') as d}<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" {d} />{/each}
					</svg>
					<span>Learners work towards an <strong class="text-white">AQA Unit Award Scheme (UAS)</strong> award: nationally recognised evidence of what they achieved.</span>
				</p>
			</div>
		</section>

		<SponsorImpact {funding} benefits={funding.benefits ?? []} inKind="materials such as filament, paints and packaging, prizes for the tournament, or equipment" />

		<ProgrammeHeroes programmeId="creatureverse" programmeName="Creatureverse" {sponsorHref} />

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
