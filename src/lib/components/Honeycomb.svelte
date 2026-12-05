<script lang="ts">
	// Orange honeycomb pattern (inline SVG) that fills its parent. Put it inside a "relative" box and set
	// how faint it is on the parent or with class. Each honeycomb on a page needs its own id.
	let { id, class: className = '' }: { id: string; class?: string } = $props();
</script>

<svg class="absolute inset-0 w-full h-full text-brand-orange {className}" aria-hidden="true">
	<defs>
		<!-- One pointy-top hexagon plus the vertical link to the next row tiles into a full honeycomb -->
		<pattern {id} width="56" height="97" patternUnits="userSpaceOnUse">
			<path d="M28 0 L56 16.17 V48.5 L28 64.67 L0 48.5 V16.17 Z M28 64.67 V97" fill="none" stroke="currentColor" stroke-width="1.2" />
		</pattern>
	</defs>
	<rect width="100%" height="100%" fill="url(#{id})" />
</svg>
