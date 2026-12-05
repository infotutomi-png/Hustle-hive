<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import HappeningSoon from '$lib/components/HappeningSoon.svelte';
	import APHomeSection from '$lib/components/APHomeSection.svelte';
	import AboutIntro from '$lib/components/AboutIntro.svelte';
	import InsideTheHive from '$lib/components/InsideTheHive.svelte';
	import ReviewsBadge from '$lib/components/ReviewsBadge.svelte';
	import HiveHeroCTA from '$lib/components/HiveHeroCTA.svelte';
	import EmailSignup from '$lib/components/EmailSignup.svelte';
	// Not on the homepage at the moment (components kept so they can come back):
	// WhereToNext.svelte (replaced by the two pathway buttons in the hero),
	// Programmes.svelte (the grid lives on /community), MakersToMarket.svelte (gallery on its own page)
	// and GoogleReviews.svelte (the full reviews widget, replaced by the short ReviewsBadge).
	// Impact figures, testimonials and a News / Stories section can be added once there's content.
</script>

<Seo
	title="Hustle Hive Darlington: Makerspace & Alternative Provision"
	description="Hands-on makerspace in Darlington: courses and programmes for young people and adults, and alternative provision for schools and local authorities."
/>

<main class="bg-black">
	<Hero />
	<HappeningSoon />
	<ReviewsBadge />
	<APHomeSection />
	<InsideTheHive />
	<!-- Who we are, then the ask: About comes before the sponsorship box -->
	<AboutIntro />
	<HiveHeroCTA />
	<EmailSignup />
</main>
