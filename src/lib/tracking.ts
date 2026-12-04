// Light-touch tracking, so we can see which pages bring bookings and enquiries.
//
// Nothing is stored on the visitor's device (no cookies, no local storage). The details below are kept in
// memory while the site is open in that tab and are gone when it's closed or reloaded. They are only sent
// anywhere when someone clicks a "Book" link (the page name goes to our bookings site) or sends us a form
// (the pages go in the email to us). The privacy policy explains this.
import { BOOKINGS_URL } from '$lib/links';

const BOOKINGS_HOST = new URL(BOOKINGS_URL).hostname.replace(/^www\./, '');

const visit = {
	/** First page of this visit, e.g. /alternative-provision */
	landing: '',
	/** How they reached the site: google, facebook, direct, or another site's name */
	source: '',
	/** The page they were on before the current one */
	previous: ''
};

const bare = (host: string) => host.toLowerCase().replace(/^www\./, '');

/** Turn a referring site into a short, readable name (l.facebook.com and m.facebook.com are both "facebook"). */
function siteName(host: string) {
	const h = bare(host);
	if (/(^|\.)facebook\.com$/.test(h) || h === 'fb.me') return 'facebook';
	if (/(^|\.)instagram\.com$/.test(h)) return 'instagram';
	if (/(^|\.)linkedin\.com$/.test(h) || h === 'lnkd.in') return 'linkedin';
	if (/(^|\.)google\.[a-z.]+$/.test(h)) return 'google';
	if (/(^|\.)bing\.com$/.test(h)) return 'bing';
	return h;
}

/** Call from the root layout's afterNavigate, so every page change is seen. */
export function recordNavigation(type: string, from: URL | null | undefined, to: URL | null | undefined) {
	if (!to) return;

	if (type === 'enter') {
		// First page of the visit (or a reload): work out how they got here
		visit.landing = to.pathname;
		const params = to.searchParams;
		let referrer: URL | null = null;
		try {
			referrer = document.referrer ? new URL(document.referrer) : null;
		} catch {
			referrer = null;
		}
		const fromThisSite = !!referrer && bare(referrer.hostname) === bare(location.hostname);

		if (params.get('utm_source')) visit.source = params.get('utm_source')!.slice(0, 40);
		else if (params.has('fbclid')) visit.source = 'facebook';
		else if (params.has('gclid') || params.has('gbraid') || params.has('wbraid')) visit.source = 'google ads';
		else if (referrer && !fromThisSite) visit.source = siteName(referrer.hostname);
		else if (!referrer) visit.source = 'direct';
		else visit.source = ''; // a reload or new tab opened from our own pages: the real source is unknown

		if (fromThisSite && referrer!.pathname !== to.pathname) visit.previous = referrer!.pathname;
		return;
	}

	// Changing the ?subject= on the contact page isn't a new page, so ignore same-page moves
	if (from && from.pathname !== to.pathname) visit.previous = from.pathname;
}

/** The visit details we add to enquiry forms. The server checks them again before using them. */
export function enquirySource() {
	return { page_before: visit.previous, landing_page: visit.landing, came_from: visit.source };
}

/** Add the visit details to a form's data just before it's sent (use inside use:enhance). */
export function addEnquirySource(formData: FormData) {
	for (const [key, value] of Object.entries(enquirySource())) formData.set(key, value);
}

/**
 * Label links to the bookings site with the page (and part of the page) they were clicked on, using
 * standard utm_ tags that the bookings site's analytics records. The label is added at the moment of
 * clicking, so it covers every Book link, including ones added later in the CMS.
 * Mark a part of the page with data-track="name" to tell its links apart (e.g. menu, footer, sticky-bar).
 */
function tagBookingsLink(link: HTMLAnchorElement) {
	let url: URL;
	try {
		url = new URL(link.href);
	} catch {
		return;
	}
	if (bare(url.hostname) !== BOOKINGS_HOST) return;

	url.searchParams.set('utm_source', bare(location.hostname));
	url.searchParams.set('utm_medium', 'website');
	url.searchParams.set('utm_campaign', location.pathname);
	url.searchParams.set('utm_content', link.closest<HTMLElement>('[data-track]')?.dataset.track ?? 'page');
	link.href = url.href;
}

/** Start labelling bookings links. Returns a function that stops it. */
export function watchBookingsLinks() {
	const onActivate = (event: Event) => {
		const target = event.target;
		const link = target instanceof Element ? target.closest('a[href]') : null;
		if (link instanceof HTMLAnchorElement) tagBookingsLink(link);
	};
	// pointerdown is the earliest moment for mouse and touch (before right-click menus and long-presses);
	// click covers the keyboard (Enter on a focused link)
	const events = ['pointerdown', 'click', 'contextmenu'];
	for (const name of events) document.addEventListener(name, onActivate, true);
	return () => {
		for (const name of events) document.removeEventListener(name, onActivate, true);
	};
}
