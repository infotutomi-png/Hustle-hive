<script lang="ts">
	// Questions and answers that open one at a time (edit them in parent-faqs.json / the CMS).
	// Also tells search engines these are FAQs (FAQPage structured data). Use once per page.
	import Disclosure from '$lib/components/Disclosure.svelte';
	import { isExternal } from '$lib/links';

	interface Faq {
		q: string;
		a: string;
		linkLabel?: string;
		linkHref?: string;
	}

	let {
		id,
		heading,
		intro = '',
		items,
		class: className = ''
	}: { id: string; heading: string; intro?: string; items: Faq[]; class?: string } = $props();

	// Escape "<" so the JSON can't close the script tag early
	const jsonLd = $derived(
		JSON.stringify({
			'@context': 'https://schema.org',
			'@type': 'FAQPage',
			mainEntity: items.map((item) => ({
				'@type': 'Question',
				name: item.q,
				acceptedAnswer: { '@type': 'Answer', text: item.a }
			}))
		}).replace(/</g, '\\u003c')
	);
</script>

<svelte:head>
	{@html `<script type="application/ld+json">${jsonLd}</script>`}
</svelte:head>

<section {id} aria-labelledby="{id}-heading" class="max-w-6xl mx-auto px-5 scroll-mt-28 {className}">
	<h2 id="{id}-heading" class="text-3xl md:text-4xl font-bold text-white {intro ? 'mb-3' : 'mb-8'}">{heading}</h2>
	{#if intro}
		<p class="text-gray-300 text-lg mb-8 max-w-3xl">{intro}</p>
	{/if}
	<div class="space-y-3 max-w-4xl">
		{#each items as item (item.q)}
			{@const external = item.linkHref ? isExternal(item.linkHref) : false}
			<Disclosure summary={item.q}>
				<p class="text-gray-300 leading-relaxed">{item.a}</p>
				{#if item.linkHref && item.linkLabel}
					<a
						href={item.linkHref}
						target={external ? '_blank' : undefined}
						rel={external ? 'noopener noreferrer' : undefined}
						class="inline-flex items-center gap-1.5 mt-3 text-brand-orange font-semibold hover:underline"
					>
						{item.linkLabel}
						{#if external}<span class="sr-only">(opens in a new tab)</span>{/if}
						<span aria-hidden="true">&rarr;</span>
					</a>
				{/if}
			</Disclosure>
		{/each}
	</div>
</section>
