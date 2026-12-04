import { fail } from '@sveltejs/kit';
import { sendEmail, escapeHtml } from '$lib/server/email';
import { enquirySourceDetails, readEnquirySource } from '$lib/server/enquirySource';
import { shortFieldError, timingError } from '$lib/server/spam';
import type { Actions } from './$types';

export const actions: Actions = {
	// Holiday club mailing list sign-up. Goes to the same inbox as the contact form.
	subscribe: async ({ request, platform }) => {
		const data = await request.formData();

		// Honeypot field is hidden from people; if it's filled in, it's a bot.
		if (data.get('website')?.toString()) {
			return { subscribed: true };
		}

		const firstName = data.get('firstName')?.toString().trim() ?? '';
		const email = data.get('email')?.toString().trim() ?? '';
		const consent = data.get('consent') === 'yes';

		// First name is optional (the homepage form only asks for an email address)
		const errors: Record<string, string> = {};
		if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
			errors.email = 'Please enter a valid email address';
		}
		if (!consent) {
			errors.consent = 'Please tick the box so we can email you';
		}
		// Spam checks (see $lib/server/spam.ts)
		const nameProblem = firstName ? shortFieldError(firstName, 'first name', 50) : null;
		if (nameProblem) errors.firstName = nameProblem;
		const timing = timingError(data.get('form_ms'));
		if (timing) errors.form = timing;
		if (Object.keys(errors).length > 0) {
			return fail(400, { signupErrors: errors, signupValues: { firstName, email } });
		}

		const apiToken = platform?.env?.POSTMARK_API_TOKEN;
		if (!apiToken) {
			console.error('POSTMARK_API_TOKEN not configured');
			return fail(500, {
				signupErrors: { form: 'Sign-up is not available right now. Please try again later.' },
				signupValues: { firstName, email }
			});
		}

		// Record when and what they agreed to, as proof of consent
		const consentedAt = new Date().toISOString();
		const consentText =
			"I'm happy to receive emails from Hustle Hive about new holiday clubs, workshops and courses. I can unsubscribe at any time.";

		const source = enquirySourceDetails(readEnquirySource(data), 'the sign-up form');

		const result = await sendEmail(apiToken, {
			subject: `Mailing list sign-up - ${firstName || email}`,
			replyTo: email,
			tag: 'mailing-list-signup',
			metadata: source.metadata,
			htmlBody: `
				<h2>Mailing list sign-up</h2>
				<table style="border-collapse: collapse; width: 100%;">
					<tr>
						<td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">First name</td>
						<td style="padding: 8px; border: 1px solid #ddd;">${escapeHtml(firstName)}</td>
					</tr>
					<tr>
						<td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Email</td>
						<td style="padding: 8px; border: 1px solid #ddd;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td>
					</tr>
					<tr>
						<td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Consent</td>
						<td style="padding: 8px; border: 1px solid #ddd;">Ticked: "${escapeHtml(consentText)}"</td>
					</tr>
					<tr>
						<td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Signed up</td>
						<td style="padding: 8px; border: 1px solid #ddd;">${consentedAt}</td>
					</tr>
					${source.html}
				</table>
			`,
			textBody: `Mailing list sign-up\n\nFirst name: ${firstName}\nEmail: ${email}\nConsent: Ticked: "${consentText}"\nSigned up: ${consentedAt}${source.text}`
		});

		if (!result.success) {
			return fail(500, {
				signupErrors: { form: 'Something went wrong. Please try again later.' },
				signupValues: { firstName, email }
			});
		}

		return { subscribed: true };
	}
};
