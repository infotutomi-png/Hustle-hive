<script lang="ts">
	// "Home / Section / This page" trail above a page's heading. Home is added automatically; the last
	// item is the current page (no link). Each link has a taller invisible tap area so it is easy to hit
	// on a phone without changing the layout. Also tells search engines the trail (BreadcrumbList).
	import { SITE_URL } from '$lib/links';

	interface Crumb {
		label: string;
		href?: string;
	}

	let { trail, class: className = 'mb-3' }: { trail: Crumb[]; class?: string } = $props();

	const items = $derived([{ label: 'Home', href: '/' }, ...trail]);

	// Escape "<" so the JSON can't close the script tag early
	const jsonLd = $derived(
		JSON.stringify({
			'@context': 'https://schema.org',
			'@type': 'BreadcrumbList',
			itemListElement: items.map((item, i) => ({
				'@type': 'ListItem',
				position: i + 1,
				name: item.label,
				...(item.href ? { item: SITE_URL + (item.href === '/' ? '' : item.href) } : {})
			}))
		}).replace(/</g, '\\u003c')
	);
</script>

<svelte:head>
	{@html `<script type="application/ld+json">${jsonLd}</script>`}
</svelte:head>

<nav aria-label="Breadcrumb" class="text-sm text-gray-300 {className}">
	<ol class="flex flex-wrap items-center gap-x-1.5">
		{#each items as item, i}
			<li class="flex items-center gap-x-1.5">
				{#if i > 0}<span aria-hidden="true">/</span>{/if}
				{#if item.href && i < items.length - 1}
					<a href={item.href} class="inline-block py-3 -my-3 hover:text-brand-orange transition-colors duration-200">{item.label}</a>
				{:else}
					<span aria-current="page">{item.label}</span>
				{/if}
			</li>
		{/each}
	</ol>
</nav>
