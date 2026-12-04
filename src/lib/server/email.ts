const POSTMARK_API_URL = 'https://api.postmarkapp.com/email';
// Must match a confirmed Sender Signature in the Postmark account
const FROM_EMAIL = 'Hustle Hive website <kieron@hustlehive.co.uk>';
const TO_EMAIL = 'gavin@hustlehive.co.uk, kieron@hustlehive.co.uk';

interface SendEmailOptions {
	subject: string;
	htmlBody: string;
	textBody: string;
	replyTo?: string;
	/** One label per email (e.g. contact-school-referral), so Postmark can count each kind of enquiry */
	tag?: string;
	/** Extra searchable details in Postmark (at most 10; names up to 20 characters, values up to 80) */
	metadata?: Record<string, string>;
}

interface PostmarkResponse {
	ErrorCode: number;
	Message: string;
}

export async function sendEmail(
	apiToken: string,
	options: SendEmailOptions
): Promise<{ success: boolean; error?: string }> {
	const { subject, htmlBody, textBody, replyTo, tag } = options;
	// Keep metadata within Postmark's limits: no empty values, names up to 20 characters, values up to 80
	const metadata = Object.fromEntries(
		Object.entries(options.metadata ?? {})
			.filter(([, value]) => value)
			.map(([key, value]) => [key.slice(0, 20), value.slice(0, 80)])
	);

	try {
		const response = await fetch(POSTMARK_API_URL, {
			method: 'POST',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
				'X-Postmark-Server-Token': apiToken
			},
			body: JSON.stringify({
				From: FROM_EMAIL,
				To: TO_EMAIL,
				Subject: subject,
				HtmlBody: htmlBody,
				TextBody: textBody,
				...(replyTo ? { ReplyTo: replyTo } : {}),
				...(tag ? { Tag: tag } : {}),
				...(Object.keys(metadata).length ? { Metadata: metadata } : {}),
				MessageStream: 'outbound'
			})
		});

		const data = (await response.json()) as PostmarkResponse;

		if (!response.ok || data.ErrorCode !== 0) {
			console.error('Postmark API error:', data);
			return {
				success: false,
				error: `Postmark error (${data.ErrorCode}): ${data.Message}`
			};
		}

		return { success: true };
	} catch (err) {
		console.error('Failed to send email:', err);
		return { success: false, error: 'Failed to connect to email service' };
	}
}

export function escapeHtml(str: string): string {
	return str
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&#039;');
}
