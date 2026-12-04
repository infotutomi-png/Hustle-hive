<script lang="ts">
	// Hive Unlocked at a glance: every programme with community funding set up (funding.json),
	// with its active cohort's progress and current price. Used on the Sponsors page.
	import { fundedProgrammes, money } from '$lib/funding';

	const rows = fundedProgrammes.filter((p) => p.active);
</script>

{#if rows.length}
	<section aria-labelledby="hive-unlocked" class="max-w-6xl mx-auto px-5 mb-16">
		<h2 id="hive-unlocked" class="text-2xl md:text-3xl font-bold text-white mb-2">Hive Unlocked: community funding</h2>
		<p class="text-gray-300 text-lg mb-6 max-w-3xl">
			Every pound sponsors give lowers the price for every learner in the cohort, and when a cohort is fully funded it's free for families. For schools' programmes, sponsorship pays for free places.
		</p>
		<ul class="rounded-2xl bg-stone-900/60 border border-stone-700/50 divide-y divide-stone-700/50">
			{#each rows as p}
				{@const c = p.active!}
				<li>
					<a href={p.pageHref} class="group flex items-center gap-4 md:gap-6 p-4 md:p-5 hover:bg-stone-800/50 transition-colors duration-200">
						{#if p.image}
							<img src={p.image} alt="" width="96" height="96" loading="lazy" class="w-16 h-16 md:w-20 md:h-20 rounded-xl object-cover flex-shrink-0" />
						{/if}
						<div class="flex-1 min-w-0">
							<div class="flex flex-wrap items-baseline justify-between gap-x-3">
								<h3 class="text-lg font-bold text-white group-hover:text-brand-orange transition-colors">{p.name} <span class="text-gray-400 font-normal text-sm">{c.name}</span></h3>
								<p class="text-sm text-gray-300">{#if p.model === 'places'}{money(p.totalReceived)} raised{:else}{money(c.secured)} / {money(c.target)} funded{/if}</p>
							</div>
							<div class="h-2 rounded-full bg-stone-700 overflow-hidden my-2" aria-hidden="true">
								<div class="h-full rounded-full {c.fullyFunded ? 'bg-green-400' : 'bg-brand-orange'}" style="width: {c.percent}%"></div>
							</div>
							<p class="font-semibold {c.fullyFunded || p.model === 'places' ? 'text-green-300' : 'text-brand-orange'}">
								{#if p.model === 'places'}{p.placesFunded} funded places so far: free for schools{:else if c.fullyFunded}Unlocked: free for families{:else if c.saving > 0}Now {money(c.price)} per learner (was {money(c.fullPrice)}){:else}{money(c.fullPrice)} per learner, until sponsors help bring it down{/if}
							</p>
						</div>
						<span class="hidden sm:block text-brand-orange text-xl" aria-hidden="true">&rarr;</span>
					</a>
				</li>
			{/each}
		</ul>
	</section>
{/if}
