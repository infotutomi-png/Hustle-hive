<script lang="ts">
	// Structured data (schema.org Course) so search engines understand a programme page:
	// who runs it, where, for which ages, how long and what it costs. Only give facts that are confirmed;
	// leave a prop out when it isn't known yet (e.g. no price until the funding is settled).
	import { page } from '$app/state';
	import { SITE_URL, company, organisationJsonLd } from '$lib/links';

	interface Props {
		name: string;
		description: string;
		/** e.g. "8-14" */
		ages?: string;
		weeks?: number;
		/** Length of each session in hours */
		hoursPerSession?: number;
		/** Price per learner in pounds for the whole course (0 for free) */
		price?: number;
		/** First session, YYYY-MM-DD */
		startDate?: string;
	}

	let { name, description, ages, weeks, hoursPerSession, price, startDate }: Props = $props();

	const jsonLd = $derived.by(() => {
		const url = SITE_URL + page.url.pathname.replace(/\/+$/, '');
		const schedule: Record<string, unknown> | undefined =
			weeks || startDate || hoursPerSession
				? {
						'@type': 'Schedule',
						...(weeks ? { repeatFrequency: 'P1W', repeatCount: weeks } : {}),
						...(hoursPerSession ? { duration: `PT${hoursPerSession}H` } : {}),
						...(startDate ? { startDate } : {})
					}
				: undefined;
		const data = {
			'@context': 'https://schema.org',
			'@type': 'Course',
			name,
			description,
			url,
			inLanguage: 'en-GB',
			provider: { '@type': 'Organization', name: company.name, url: SITE_URL, sameAs: organisationJsonLd.sameAs },
			...(ages ? { audience: { '@type': 'PeopleAudience', suggestedMinAge: +ages.split('-')[0], suggestedMaxAge: +ages.split('-')[1] } } : {}),
			...(price !== undefined
				? { offers: { '@type': 'Offer', category: price === 0 ? 'Free' : 'Paid', price, priceCurrency: 'GBP', url } }
				: {}),
			hasCourseInstance: {
				'@type': 'CourseInstance',
				courseMode: 'Onsite',
				location: { '@type': 'Place', name: 'Hustle Hive', address: organisationJsonLd.address },
				...(schedule ? { courseSchedule: schedule } : {}),
				...(weeks && hoursPerSession ? { courseWorkload: `PT${weeks * (hoursPerSession ?? 0)}H` } : {})
			}
		};
		// Escape "<" so the JSON can't close the script tag early
		return JSON.stringify(data).replace(/</g, '\u003c');
	});
</script>

<svelte:head>
	{@html `<script type="application/ld+json">${jsonLd}</script>`}
</svelte:head>
