<script lang="ts">
	import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';
	import MoreProgrammes from '$lib/components/MoreProgrammes.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import ClickToLoad from '$lib/components/ClickToLoad.svelte';
	import SubjectTags from '$lib/components/SubjectTags.svelte';
	import { contactHref } from '$lib/links';
	import ProgrammeType from '$lib/components/ProgrammeType.svelte';

	const details = ['Ages 8–11', 'Holiday club'];

	const activities = [
		{ title: 'Create a mini brand', text: 'Invent a character, a name and a logo of your own' },
		{ title: 'Learn how brands work', text: 'What makes a good logo, how colour works, and spotting famous logos' },
		{ title: 'Make real products', text: 'Turn your design into something you can wear or use, with our printers and heat presses' },
		{ title: 'Jingles and commercials', text: 'Write a jingle and make a commercial to launch your brand' },
		{ title: 'Designer showcase', text: 'Show off what you have made at the end of the day' },
		{ title: 'Something to take home', text: 'Every child leaves with something they designed and made' }
	];

	const shirts = [
		{ image: '/images/brand-lab-shirt-chillz.webp', alt: 'A finished T-shirt printed with Chillz, a fluffy blue monster in headphones and a star T-shirt' },
		{ image: '/images/brand-lab-shirt-monster.webp', alt: 'A finished T-shirt printed with a blue, green and pink three-eyed monster holding a racket' }
	];

	// Cloudflare Stream video IDs
	const commercials = [
		{
			id: '1b55848a173eef5f3ec6723a519f6c13',
			name: 'Chillz',
			caption: 'from pencil drawing to T-shirt to animated advert.',
			title: 'The Chillz commercial: the Brand Lab character snowboarding through ice to a party'
		},
		{
			id: 'bf1bd04d5b2d4eab907e5cb87274ba96',
			name: 'Rabbids Daaa!',
			caption: 'a fan-made commercial by one of our teams, just for fun (not a real product).',
			title: 'The Rabbids Daaa! commercial: a fan-made advert by a Brand Lab team, with a rabbit causing chaos in a muddy arena'
		}
	];

	const sessionPhotos = [
		{ image: '/images/brand-lab-table.webp', alt: 'Children designing logos and characters round the table at Hustle HQ', width: 1400, height: 952 },
		{ image: '/images/brand-lab-smile.webp', alt: 'A smiling Brand Lab designer next to a laptop', width: 900, height: 1200 },
		{ image: '/images/brand-lab-showcase.webp', alt: 'Children watching the Hive City Fashion Week showcase on the projector screen', width: 1400, height: 1050 }
	];

	const buttonClass =
		'w-full sm:w-auto justify-center text-center inline-flex items-center gap-2 px-6 sm:px-8 py-4 bg-brand-orange hover:bg-brand-orange-dark text-black font-semibold rounded-lg transition-colors duration-200 text-base sm:text-lg';
</script>

<Seo
	title="Brand Lab Holiday Club in Darlington, Ages 8–11 - Hustle Hive"
	description="Brand Lab, our Darlington holiday club for ages 8–11: see the mini brands, T-shirts and commercials young designers created, and register interest."
	image="/og/brand-lab.jpg"
	imageAlt="Children printing their own T-shirt designs with a heat press"
/>

{#snippet interestButton()}
	<a href={contactHref('holiday-clubs')} class={buttonClass}>
		Tell me when it's back
		<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
			<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
		</svg>
	</a>
{/snippet}

<main class="bg-black min-h-screen pt-32 pb-20">
	<!-- Header -->
	<section class="max-w-6xl mx-auto px-5 mb-12">
		<Breadcrumbs trail={[{ label: 'Community & Youth', href: '/community' }, { label: 'Brand Lab' }]} />
		<ProgrammeType class="mb-4" />
		<div class="flex items-center gap-3 mb-4">
			<svg class="w-10 h-10 text-brand-orange flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
				<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
			</svg>
			<h1 class="text-4xl md:text-5xl font-bold text-white">Brand Lab</h1>
		</div>
		<p class="text-lg md:text-xl text-gray-300 mb-6">
			Our holiday club for ages 8–11, where young designers created their own mini brand, designed products and made something to take home.
		</p>
		<div class="rounded-xl bg-brand-orange/10 border border-brand-orange/40 px-5 py-4 mb-6 max-w-3xl">
			<p class="text-white font-semibold">Brand Lab last ran in October half term 2026.</p>
			<p class="text-gray-300">We're planning to run it again. Register your interest and we'll let you know first.</p>
		</div>
		<ul class="flex flex-wrap gap-2 mb-8">
			{#each details as detail}
				<li class="px-4 py-1.5 rounded-full border border-stone-700 text-gray-200 text-sm font-medium">{detail}</li>
			{/each}
		</ul>
		<SubjectTags class="mb-8" />
		{@render interestButton()}
	</section>

	<!-- Divider -->
	<div class="max-w-6xl mx-auto px-5">
		<div class="border-t border-stone-700/50 mb-12"></div>
	</div>

	<!-- Main photo -->
	<section class="max-w-4xl mx-auto px-5 mb-16">
		<img
			src="/images/brand-lab-demo.webp"
			alt="A Hustle Hive leader showing a group of children the 3D printer and heat presses under the Ideas Made Here sign"
			width="1400"
			height="1050"
			class="w-full h-auto aspect-[16/10] object-cover rounded-2xl border border-stone-700/50"
		/>
	</section>

	<div class="max-w-6xl mx-auto px-5 space-y-20">
		<!-- What happens -->
		<section aria-labelledby="what-happens">
			<h2 id="what-happens" class="text-2xl md:text-3xl font-bold text-white mb-6">What happened at Brand Lab</h2>
			<ul class="grid md:grid-cols-2 gap-4">
				{#each activities as item}
					<li class="flex items-start gap-3">
						<div class="w-6 h-6 bg-brand-orange/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
							<svg class="w-4 h-4 text-brand-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
							</svg>
						</div>
						<div>
							<h3 class="text-white font-semibold">{item.title}</h3>
							<p class="text-gray-300">{item.text}</p>
						</div>
					</li>
				{/each}
			</ul>
		</section>

		<!-- From sketch to T-shirt -->
		<section aria-labelledby="sketch-to-shirt">
			<h2 id="sketch-to-shirt" class="text-2xl md:text-3xl font-bold text-white mb-3">From sketch to T-shirt</h2>
			<p class="text-gray-300 text-lg mb-8 max-w-3xl">Every design starts as a drawing. Here's where our October half-term designers began, and what their ideas became.</p>
			<img
				src="/images/brand-lab-sketches.webp"
				alt="Where it started: five hand-drawn characters by Brand Lab children, coloured in pencil"
				width="1400"
				height="788"
				loading="lazy"
				class="w-full h-auto rounded-2xl border border-stone-700/50 mb-4"
			/>
			<div class="flex items-center justify-center gap-2 text-brand-orange font-semibold my-4" aria-hidden="true">
				<span>Sketch</span>
				<svg class="w-5 h-5 rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
				</svg>
				<span>Finished product</span>
			</div>
			<ul class="grid sm:grid-cols-2 gap-4">
				{#each shirts as shirt}
					<li class="rounded-2xl bg-white overflow-hidden border border-stone-700/50">
						<img src={shirt.image} alt={shirt.alt} width="700" height="674" loading="lazy" class="w-full h-auto" />
					</li>
				{/each}
			</ul>

			<!-- Commercials (Cloudflare Stream). They don't autoplay; the poster image shows until someone presses play. -->
			<div class="mt-10">
				<h3 class="text-xl md:text-2xl font-bold text-white mb-2">The commercials</h3>
				<p class="text-gray-300 mb-6">Our designers also wrote jingles and made a commercial for their brands.</p>
				<div class="grid md:grid-cols-2 gap-6">
					{#each commercials as video}
						<figure>
							<div class="relative w-full aspect-video rounded-2xl overflow-hidden border border-stone-700/50 bg-stone-900">
								<!-- The video player only loads when someone presses play -->
								<ClickToLoad
									src="https://customer-cclrl1ux6vgu15bo.cloudflarestream.com/{video.id}/iframe?autoplay=true&preload=auto"
									title={video.title}
									label="Play video"
									poster="https://customer-cclrl1ux6vgu15bo.cloudflarestream.com/{video.id}/thumbnails/thumbnail.jpg?height=600"
									allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;"
								/>
							</div>
							<figcaption class="text-gray-300 mt-3"><strong class="text-white">{video.name}:</strong> {video.caption}</figcaption>
						</figure>
					{/each}
				</div>
			</div>
		</section>

		<!-- Session photos -->
		<section aria-labelledby="half-term">
			<h2 id="half-term" class="text-2xl md:text-3xl font-bold text-white mb-6">Brand Lab, October half term</h2>
			<ul class="grid md:grid-cols-3 gap-4">
				{#each sessionPhotos as photo}
					<li>
						<img
							src={photo.image}
							alt={photo.alt}
							width={photo.width}
							height={photo.height}
							loading="lazy"
							class="w-full aspect-[4/3] md:aspect-[3/4] object-cover rounded-2xl border border-stone-700/50"
						/>
					</li>
				{/each}
			</ul>
		</section>

		<!-- Book -->
		<section aria-labelledby="book" class="rounded-2xl bg-stone-900/50 border border-brand-orange/40 p-6 md:p-8">
			<h2 id="book" class="text-2xl md:text-3xl font-bold text-white mb-3">Want Brand Lab to come back?</h2>
			<p class="text-gray-300 text-lg mb-6 max-w-3xl">
				There are no dates yet, but we're planning to run it again. Register your interest and we'll let you know as soon as the next Brand Lab is booked in.
			</p>
			{@render interestButton()}
		</section>

		<MoreProgrammes />
	</div>
</main>
