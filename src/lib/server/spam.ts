// Spam checks for the website's forms, on top of the hidden "website" honeypot field and SvelteKit's
// check that form posts come from our own pages.
//
// Every check here shows the person a message they can act on, so a real enquiry is never silently lost.
// Only the honeypot pretends to succeed, because only a bot can fill in a field people can't see.

/** People can't fill in and send a form this quickly; most bots do it instantly. */
const MIN_FORM_MS = 2000;
/** More links than this in a message is almost always spam. */
const MAX_LINKS = 2;

const CONTACT_EMAIL = 'kieron@hustlehive.co.uk';

const LINK = /(https?:\/\/|www\.)\S+/gi;
const MARKUP_LINK = /\[url[=\]]|<a\s|\[link[=\]]/i;
const LINKISH = /https?:\/\/|www\.|<|>|\[url/i;

/**
 * Check the form timer that the page's code adds (see $lib/formTimer).
 * Missing means the page's code never ran: real browsers run it, most bots don't.
 */
export function timingError(value: unknown): string | null {
	const ms = typeof value === 'string' || typeof value === 'number' ? Number(value) : NaN;
	if (!Number.isFinite(ms)) {
		return `Sorry, we couldn't send this from your browser. Please try again, or email us at ${CONTACT_EMAIL}.`;
	}
	if (ms < MIN_FORM_MS) {
		return 'That was very quick! Please wait a moment and send it again.';
	}
	return null;
}

/** For short fields like a name or town: no links or code, and a sensible length. */
export function shortFieldError(value: string, label: string, maxLength = 100): string | null {
	if (value.length > maxLength) return `Please keep your ${label} under ${maxLength} characters.`;
	return LINKISH.test(value) ? `Please enter just your ${label}, without web links.` : null;
}

/** For messages: limit the number of links, and refuse forum-style link code. */
export function messageError(value: string, maxLength = 5000): string | null {
	if (value.length > maxLength) {
		return `Please keep your message under ${maxLength.toLocaleString('en-GB')} characters.`;
	}
	if (MARKUP_LINK.test(value)) {
		return 'Please remove the link code from your message (plain web addresses are fine).';
	}
	if ((value.match(LINK) ?? []).length > MAX_LINKS) {
		return `To help us stop spam, please include no more than ${MAX_LINKS} web links.`;
	}
	return null;
}
