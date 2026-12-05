// Splits off the last word of a label, so an arrow or icon after it can be kept on the same line
// (wrap the last word and the icon in a whitespace-nowrap span).
// Joins the last two words with a non-breaking space, so a paragraph never ends with one word on a line
// by itself (works in every browser, unlike CSS text-wrap: pretty).
export function noOrphan(text: string): string {
	return text.trim().replace(/\s+(\S+)$/, ' $1');
}

// True when a short status line contains a date (a number, a month or a day of the week),
// e.g. "Saturday 13 December" or "October half term", but not "Register your interest".
const MONTH_OR_DAY =
	/\b(January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|Mon|Tue|Tues|Wed|Thu|Thurs|Fri|Sat|Sun)\b/;
export function mentionsDate(text: string): boolean {
	return /\d/.test(text) || MONTH_OR_DAY.test(text);
}

export function splitLastWord(text: string): { start: string; last: string } {
	const words = text.trim().split(/\s+/);
	const last = words.pop() ?? '';
	return { start: words.join(' '), last };
}

// Lets a long title such as "ECO//FUTURE" wrap after its slashes on the narrowest phones,
// instead of breaking in the middle of a word (adds an invisible break point, U+200B, after each run of slashes).
export function breakAfterSlashes(text: string): string {
	return text.replace(/(\/+)(?=\S)/g, '$1​');
}
