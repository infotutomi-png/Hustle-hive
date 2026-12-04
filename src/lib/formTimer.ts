// Times how long a form has been on screen, as a simple spam check (see $lib/server/spam.ts).
// Most spam bots send a form without running the page's code, or the instant the page loads;
// people take at least a few seconds. Nothing is stored: the time is only sent with the form.

/** Call once when the form's component is created. */
export function startFormTimer() {
	const shownAt = Date.now();
	const ms = () => String(Date.now() - shownAt);
	return {
		/** Milliseconds since the form appeared, for a JSON body */
		ms,
		/** Add the time to a form's data just before it's sent (use inside use:enhance) */
		add: (formData: FormData) => formData.set('form_ms', ms())
	};
}
