// Folding long lists on phones: items after the first few are hidden until "Show all" is pressed
// (see ShowAll.svelte). From the breakpoint up, every item always shows.
// The class names are written out in full so Tailwind finds them.
const FOLDED = {
	md: { block: 'hidden md:block', flex: 'hidden md:flex' },
	lg: { block: 'hidden lg:block', flex: 'hidden lg:flex' }
} as const;

/** Class for list item `index`: hidden on small screens when it's past `shown` and the list is closed. */
export function folded(index: number, shown: number, open: boolean, from: 'md' | 'lg' = 'md', display: 'block' | 'flex' = 'block'): string {
	return !open && index >= shown ? FOLDED[from][display] : '';
}
