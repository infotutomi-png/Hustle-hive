// Where an enquiry came from: the page the person was on before the form, the first page of their visit,
// and how they found the site. The browser adds these to the form (see $lib/tracking); they can't be
// trusted, so anything that doesn't look like a page address or a site name is dropped.
import { escapeHtml } from './email';

export interface EnquirySource {
	pageBefore: string;
	landingPage: string;
	cameFrom: string;
}

const PAGE = /^\/[A-Za-z0-9\-._~/]{0,79}$/;
const SITE = /^[A-Za-z0-9\-._ ]{1,40}$/;

const clean = (value: unknown, pattern: RegExp) =>
	typeof value === 'string' && pattern.test(value.trim()) ? value.trim() : '';

/** Read the source fields from a submitted form, or from a JSON body. */
export function readEnquirySource(data: FormData | Record<string, unknown>): EnquirySource {
	const get = (key: string) => (data instanceof FormData ? data.get(key) : data[key]);
	return {
		pageBefore: clean(get('page_before'), PAGE),
		landingPage: clean(get('landing_page'), PAGE),
		cameFrom: clean(get('came_from'), SITE)
	};
}

const describeSource = (s: string) =>
	s === 'direct' ? 'Direct (typed in, a bookmark, or a link in an app or email)' : s || 'Not known';

/** Rows for the enquiry email, and the same details for Postmark. Empty if the browser sent nothing. */
export function enquirySourceDetails(source: EnquirySource, formName = 'the form') {
	if (!source.pageBefore && !source.landingPage && !source.cameFrom) {
		return { html: '', text: '', metadata: {} as Record<string, string> };
	}
	const rows: [string, string][] = [
		['Page before ' + formName, source.pageBefore || `None (they opened ${formName} first)`],
		['First page of visit', source.landingPage || 'Not known'],
		['Found us through', describeSource(source.cameFrom)]
	];
	const cell = 'padding: 8px; border: 1px solid #ddd;';
	return {
		html: rows
			.map(
				([label, value]) =>
					`<tr><td style="${cell} font-weight: bold; color: #666;">${escapeHtml(label)}</td><td style="${cell} color: #666;">${escapeHtml(value)}</td></tr>`
			)
			.join(''),
		text: '\n\n' + rows.map(([label, value]) => `${label}: ${value}`).join('\n'),
		metadata: {
			page_before: source.pageBefore || '(none)',
			landing_page: source.landingPage,
			came_from: source.cameFrom
		}
	};
}
