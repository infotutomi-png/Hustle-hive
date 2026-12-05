<script lang="ts">
	// Hive Heroes for one programme (see programmeSupporters in $lib/funding).
	// "row": a slim strip of logos, e.g. under the funding card.
	// "full": a section with logos, links and what they supported, or an invitation when there are none yet.
	import { programmeSupporters } from '$lib/funding';
	import { displayName } from '$lib/supporters';
	import { SUPPORTERS_URL } from '$lib/supporters';

	interface Props {
		programmeId: string;
		programmeName: string;
		variant?: 'row' | 'full';
		/** Where "become a Hive Hero" goes, e.g. #sponsor */
		sponsorHref: string;
		/** Optional line under the heading (full variant) */
		text?: string;
	}

	let { programmeId, programmeName, variant = 'full', sponsorHref, text }: Props = $props();

	const heroes = $derived(programmeSupporters(programmeId));
</script>

{#if variant === 'row'}
	<div class="mt-4 flex flex-wrap items-center gap-3">
		{#if heroes.length}
			<p class="text-sm text-gray-300 mr-1">Supported by</p>
			{#each heroes as h}
				{@const label = displayName(h)}
				{#if !h.anonymous && h.logo}
					<svelte:element this={h.url ? 'a' : 'span'} href={h.url || undefined} target={h.url ? '_blank' : undefined} rel={h.url ? 'noopener noreferrer' : undefined} class="rounded-lg bg-white px-3 py-2 hover:ring-2 hover:ring-brand-orange transition">
						<img src={h.logo} alt={label} class="h-7 w-auto max-w-[130px] object-contain" />
					</svelte:element>
				{:else}
					<span class="rounded-lg border border-stone-600 px-3 py-2 text-sm text-white font-semibold">{label}</span>
				{/if}
			{/each}
		{:else}
			<p class="text-sm text-gray-300">
				No Hive Heroes for {programmeName} yet. <a href={sponsorHref} class="text-brand-orange font-semibold hover:underline">Could your business be the first?</a>
			</p>
		{/if}
	</div>
{:else}
	<section aria-labelledby="heroes-{programmeId}">
		<h2 id="heroes-{programmeId}" class="text-2xl md:text-3xl font-bold text-white mb-3">Meet our {programmeName} Hive Heroes</h2>
		<p class="text-gray-300 text-lg leading-relaxed max-w-3xl mb-6">
			{text ?? 'These businesses are helping remove financial barriers and inspire the next generation of designers, engineers and innovators.'}
		</p>
		{#if heroes.length}
			<ul class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
				{#each heroes as h}
					{@const label = displayName(h)}
					<li class="rounded-2xl bg-stone-900/50 border {h.major ? 'border-brand-orange/60' : 'border-stone-700/50'} p-5 flex flex-col">
						<div class="flex items-center gap-3 mb-3">
							{#if !h.anonymous && h.logo}
								<span class="rounded-lg bg-white px-3 py-2 flex-shrink-0"><img src={h.logo} alt="" class="h-9 w-auto max-w-[150px] object-contain" /></span>
							{/if}
							<div>
								<h3 class="text-white font-bold">{label}</h3>
								{#if h.major}<p class="text-brand-orange text-xs font-bold uppercase tracking-wider">Major sponsor</p>{/if}
							</div>
						</div>
						{#if h.supported}<p class="text-gray-300 text-sm leading-relaxed mb-2">{h.supported}</p>{/if}
						{#if h.cohorts.length}<p class="text-gray-300 text-sm mb-2">Supported {programmeName}: {h.cohorts.join(', ')}</p>{/if}
						{#if !h.anonymous && h.url}
							<a href={h.url} target="_blank" rel="noopener noreferrer" class="mt-auto text-brand-orange text-sm font-semibold hover:underline">
								Visit {h.name}<span class="sr-only"> (opens in a new tab)</span> <span aria-hidden="true">&rarr;</span>
							</a>
						{/if}
					</li>
				{/each}
			</ul>
		{:else}
			<div class="rounded-2xl border border-dashed border-brand-orange/50 bg-brand-orange/5 p-6 md:p-8 mb-6 flex flex-col sm:flex-row sm:items-center gap-5">
				<img src="/images/hustlehive-logo-160.webp" alt="" width="146" height="160" class="w-14 h-auto flex-shrink-0" />
				<div class="flex-1">
					<p class="text-white text-xl font-bold mb-1">Be the first {programmeName} Hive Hero</p>
					<p class="text-gray-300">Your business could be the first name here, helping every family in the cohort.</p>
				</div>
				<a href={sponsorHref} class="inline-flex text-center justify-center items-center px-6 py-3 bg-brand-orange hover:bg-brand-orange-dark text-black font-semibold rounded-lg transition-colors duration-200">Become a sponsor</a>
			</div>
		{/if}
		<a href={SUPPORTERS_URL} class="inline-flex items-center gap-2 text-brand-orange font-semibold hover:underline">
			See all our Hive Heroes <span aria-hidden="true">&rarr;</span>
		</a>
	</section>
{/if}
