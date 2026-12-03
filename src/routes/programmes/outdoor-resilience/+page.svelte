<script lang="ts">
	import ProgrammePage from '$lib/components/ProgrammePage.svelte';
	import CourseSchema from '$lib/components/CourseSchema.svelte';
</script>

<CourseSchema
	name="Outdoor Resilience & Mentoring"
	description="Outdoor mental health and resilience days for young people in Darlington, in small groups of six, plus one-to-one mentoring for young adults moving from school to work."
/>

<ProgrammePage
	title="Outdoor Resilience & Mentoring"
	seoTitle="Outdoor Resilience & Mentoring for Young People - Hustle Hive"
	seoDescription="Outdoor resilience days for young people in Darlington, plus one-to-one mentoring with clinical supervision for young adults moving into work."
	ogImage="/og/outdoor-resilience.jpg"
	ogImageAlt="Gavin Copland from Hustle Hive with two young people and their rucksacks on a sunny countryside walk"
	tagline="Outdoor mental health and resilience days, and one-to-one mentoring."
	badge="Dates to be confirmed"
	intro={[
		'We run outdoor mental health and resilience courses for young people who would otherwise never get the chance, plus one-to-one mentoring for young adults finding their feet as they make the uncertain move from school to work.',
		"One young man we work with had lived in the shadow of Roseberry Topping his whole life and never once been up it. No car to get there, no one to climb it with, no one to show him where to start. A few weeks into one of our courses, we stood on the top together. That's why we do this."
	]}
	image="/images/outdoor-resilience-walk.webp"
	imageAlt="Gavin Copland from Hustle Hive with two young people and their rucksacks on a sunny countryside walk"
	imageWidth={1145}
	imageHeight={859}
	contactSubject="outdoor-resilience"
	contactMessage="Hello, I'd like to register interest in Outdoor Resilience & Mentoring."
	stepsHeading="Two ways we help"
	steps={[
		{ title: 'Outdoor resilience days', text: 'a full day outdoors in a small group of six, building confidence, wellbeing and soft skills, with ongoing support afterwards' },
		{ title: 'One-to-one mentoring', text: 'six mentoring sessions for a young adult moving from school to work, with clinical supervision from a Clinical Psychologist' }
	]}
	learnHeading="What young people gain"
	learn={[
		{ title: 'Confidence and resilience', text: 'trying new things and finding out what they can do' },
		{ title: 'Soft skills', text: 'teamwork, communication and problem-solving' },
		{ title: 'An AQA certificated award', text: 'something to put on their CV' },
		{ title: 'Ongoing support', text: 'someone in their corner after the day is done' }
	]}
	extraHeading="Safe hands"
	extra={[
		'Our outdoor work is led by our qualified team, including Gavin Copland: Mountain Leader, Designated Safeguarding Lead and outdoor first aider. All our leaders are DBS-checked, and every activity is risk assessed.'
	]}
	details={[
		{ title: 'Who it\'s for', text: 'young people who would otherwise miss out, and young adults moving from school to work.' },
		{ title: 'Group size', text: 'outdoor days run in small groups of six.' },
		{ title: 'When', text: 'dates are arranged once a group has formed.' },
		{ title: 'Funding', text: 'this work is funded by local business sponsors.' }
	]}
	sponsorId="outdoor-mentoring"
/>
