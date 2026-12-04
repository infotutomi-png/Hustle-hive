<script lang="ts">
	// "More programmes" links at the bottom of each programme page: the other live programmes,
	// so visitors (and search engines) can move between them without going back to Community & Youth.
	// Archived and coming-soon programmes are left out (edit them in programmes.json / the CMS).
	import { page } from '$app/state';
	import { activeProgrammes } from '$lib/programmes';
	import { typeInfo } from '$lib/programmeTypes';
	import { isExternal } from '$lib/links';

	const current = $derived(page.url.pathname.replace(/\/+$/, ''));
	const others = $derived(
		(activeProgrammes as (typeof activeProgrammes[number] & { type?: string; comingSoon?: boolean })[]).filter(
			(p) => !p.comingSoon && !isExternal(p.href) && p.href !== current && !current.startsWith(p.href + '/')
		)
	);
</script>

{#if others.length}
	<nav aria-labelledby="more-programmes" class="border-t border-stone-700/50 pt-10">
		<h2 id="more-programmes" class="text-2xl md:text-3xl font-bold text-white mb-5">More programmes</h2>
		<ul class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
			{#each others as p (p.href)}
				{@const type = typeInfo(p.type)}
				<li>
					<a
						href={p.href}
						class="group flex items-center justify-between gap-3 h-full rounded-xl bg-stone-900/50 border border-stone-700/50 hover:border-brand-orange/60 px-4 py-3.5 transition-colors duration-200"
					>
						<span>
							<span class="block text-white font-semibold leading-snug group-hover:text-brand-orange transition-colors duration-200">{p.title}</span>
							{#if type}<span class="block text-gray-300 text-sm mt-0.5">{type.label}</span>{/if}
						</span>
						<span class="text-brand-orange flex-shrink-0" aria-hidden="true">&rarr;</span>
					</a>
				</li>
			{/each}
		</ul>
		<p class="mt-5">
			<a href="/community#programmes" class="inline-flex items-center gap-2 text-brand-orange font-semibold hover:underline">
				See all programmes <span aria-hidden="true">&rarr;</span>
			</a>
		</p>
	</nav>
{/if}
