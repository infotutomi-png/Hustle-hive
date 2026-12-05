// Splits off the last word of a label, so an arrow or icon after it can be kept on the same line
// (wrap the last word and the icon in a whitespace-nowrap span).
// Joins the last two words with a non-breaking space, so a paragraph never ends with one word on a line
// by itself (works in every browser, unlike CSS text-wrap: pretty).
export function noOrphan(text: string): string {
	return text.trim().replace(/\s+(\S+)$/, ' $1');
}

export function splitLastWord(text: string): { start: string; last: string } {
	const words = text.trim().split(/\s+/);
	const last = words.pop() ?? '';
	return { start: words.join(' '), last };
}
