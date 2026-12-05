<script lang="ts">
	// Short Google reviews panel for the homepage: rating, one real review and a link to all reviews on Google.
	// Edit the quote in src/lib/content/home.json → reviews (CMS: Homepage → Reviews).
	// (The full reviews widget is in GoogleReviews.svelte if it's wanted again.)
	import home from '$lib/content/home.json';
	import { GOOGLE_BUSINESS_URL } from '$lib/links';
	import { noOrphan } from '$lib/text';

	const r = home.reviews;
</script>

<section aria-labelledby="reviews-heading" class="py-6 md:py-8 bg-black">
	<div class="max-w-4xl mx-auto px-5">
		<div class="rounded-2xl bg-stone-900/70 border border-stone-700/60 p-5 md:p-8 flex flex-col md:flex-row md:items-center gap-5 md:gap-8">
			<!-- Google "G" beside the heading, with the stars under the heading (so the heading keeps its full width) -->
			<div class="flex items-center gap-3 flex-shrink-0">
					<svg class="w-10 h-10 flex-shrink-0" viewBox="0 0 48 48" aria-hidden="true">
						<path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
						<path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
						<path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
						<path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
				</svg>
				<div>
					<h2 id="reviews-heading" class="text-xl md:text-2xl font-bold text-white leading-tight whitespace-nowrap">Google reviews</h2>
					<p class="flex items-center gap-1 mt-1 text-brand-orange" aria-label="Rated 5 out of 5">
						{#each Array(5) as _}
							<svg class="w-5 h-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M9.05 2.93c.3-.92 1.6-.92 1.9 0l1.07 3.29a1 1 0 00.95.69h3.46c.97 0 1.37 1.24.59 1.81l-2.8 2.03a1 1 0 00-.36 1.12l1.07 3.29c.3.92-.76 1.69-1.54 1.12l-2.8-2.03a1 1 0 00-1.18 0l-2.8 2.03c-.78.57-1.83-.2-1.54-1.12l1.07-3.29a1 1 0 00-.36-1.12l-2.8-2.03c-.78-.57-.38-1.81.59-1.81h3.46a1 1 0 00.95-.69l1.07-3.29z" /></svg>
						{/each}
					</p>
				</div>
			</div>

			<figure class="flex-1 md:border-l md:border-stone-700/60 md:pl-8">
				<blockquote class="text-gray-200 text-base md:text-lg leading-relaxed text-pretty">"{noOrphan(r.quote)}"</blockquote>
				<figcaption class="text-gray-300 text-sm mt-2">{r.author}, on Google</figcaption>
			</figure>

			<a
				href={GOOGLE_BUSINESS_URL}
				target="_blank"
				rel="noopener noreferrer"
				class="inline-flex items-center justify-center gap-2 min-h-12 px-6 py-2 border border-stone-500 hover:border-brand-orange text-white font-semibold rounded-lg transition-colors duration-200 flex-shrink-0"
			>
				Read our reviews<span class="sr-only"> on Google (opens in a new tab)</span>
				<span aria-hidden="true">&rarr;</span>
			</a>
		</div>
	</div>
</section>
