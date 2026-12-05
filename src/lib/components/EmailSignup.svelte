<script lang="ts">
	// Mailing list sign-up for the homepage: email address and consent only
	// (handled by the "subscribe" action in routes/+page.server.ts, which must use the same consent wording).
	import { enhance } from '$app/forms';
	import { page } from '$app/state';
	import { addEnquirySource } from '$lib/tracking';
	import { startFormTimer } from '$lib/formTimer';

	// Spam check: how long the form has been on screen (see $lib/server/spam.ts)
	const formTimer = startFormTimer();

	let isSubmitting = $state(false);

	const heading = "Be first to hear what's happening at Hustle Hive";

	const form = $derived(page.form as {
		subscribed?: boolean;
		signupErrors?: Record<string, string>;
		signupValues?: { firstName: string; email: string };
	} | null);
</script>

<section id="mailing-list" class="pt-6 pb-8 md:py-16 bg-black scroll-mt-24">
	<div class="max-w-3xl mx-auto px-5">
		<div class="bg-brand-orange/10 border border-brand-orange/30 rounded-2xl p-5 md:p-10">
			{#if form?.subscribed}
				<div class="text-center py-4" role="status">
					<div class="w-14 h-14 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
						<svg class="w-7 h-7 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
						</svg>
					</div>
					<h2 class="text-2xl md:text-3xl font-bold text-white mb-2">You're on the list!</h2>
					<p class="text-gray-300">We'll email you when new holiday clubs, workshops and courses open.</p>
				</div>
			{:else}
				<!-- Envelope above the heading, so the heading, text, field, checkbox and privacy note all share one left edge -->
				<div class="mb-6 md:mb-8">
					<svg class="w-8 h-8 md:w-10 md:h-10 text-brand-orange mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
					</svg>
					<h2 class="text-2xl md:text-3xl font-bold text-white mb-2 leading-tight text-balance">{heading}</h2>
					<p class="text-gray-300 text-pretty">New holiday clubs, workshops, courses and funded places, straight to your&nbsp;inbox.</p>
				</div>

				<form
					method="POST"
					action="/?/subscribe"
					use:enhance={({ formData }) => {
						addEnquirySource(formData);
						formTimer.add(formData);
						isSubmitting = true;
						return async ({ update }) => {
							isSubmitting = false;
							await update({ reset: false, invalidateAll: false });
						};
					}}
					class="space-y-4"
					novalidate
				>
					<!-- Honeypot: hidden from people, bots tend to fill it in -->
					<div class="absolute -left-[9999px]" aria-hidden="true">
						<label for="signup-website">Leave this field empty</label>
						<input type="text" id="signup-website" name="website" tabindex="-1" autocomplete="off" />
					</div>

					<div>
						<label for="signup-email" class="sr-only">Email address</label>
						<!-- Phones: field and button each full width, stacked. Bigger screens: side by side. Both 48px tall. -->
						<div class="flex flex-col sm:flex-row gap-3">
							<input
								type="email"
								id="signup-email"
								name="email"
								autocomplete="email"
								required
								value={form?.signupValues?.email ?? ''}
								aria-invalid={!!form?.signupErrors?.email}
								class="w-full sm:flex-1 min-w-0 h-12 px-4 bg-stone-800 border border-stone-600 rounded-lg text-base text-white placeholder-gray-400 focus:outline-none focus:border-brand-orange transition-colors duration-200"
								placeholder="Your email address"
							/>
							<button
								type="submit"
								disabled={isSubmitting}
								class="w-full sm:w-auto h-12 px-8 bg-brand-orange hover:bg-brand-orange-dark disabled:bg-brand-orange/50 disabled:cursor-not-allowed text-black text-base font-semibold rounded-lg transition-colors duration-200 whitespace-nowrap"
							>
								{isSubmitting ? 'Signing up...' : 'Sign up'}
							</button>
						</div>
						{#if form?.signupErrors?.email}
							<p class="text-red-400 text-sm mt-2">{form.signupErrors.email}</p>
						{/if}
					</div>

					<div>
						<label class="flex items-start gap-3 cursor-pointer">
							<input
								type="checkbox"
								name="consent"
								value="yes"
								required
								aria-invalid={!!form?.signupErrors?.consent}
								class="m-0 mt-0.5 w-5 h-5 flex-shrink-0 accent-brand-orange"
							/>
							<span class="text-gray-300 text-sm leading-relaxed text-pretty">
								I'm happy to receive emails from Hustle Hive about new holiday clubs, workshops and courses. I can unsubscribe at any time.
							</span>
						</label>
						{#if form?.signupErrors?.consent}
							<p class="text-red-400 text-sm mt-2">{form.signupErrors.consent}</p>
						{/if}
					</div>

					{#if form?.signupErrors?.form}
						<div class="bg-red-900/30 border border-red-500/50 rounded-lg p-4">
							<p class="text-red-400 text-sm">{form.signupErrors.form}</p>
						</div>
					{/if}

					<p class="text-gray-300 text-sm">
						We'll only use your email address for this. See our
						<a href="/privacy" class="text-brand-orange hover:underline">Privacy Policy</a>.
					</p>
				</form>
			{/if}
		</div>
	</div>
</section>
