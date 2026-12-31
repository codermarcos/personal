import { readFileSync } from "node:fs";

const dist = new URL("../../dist/", import.meta.url);

// It's a function so the dev server reads the CSS again on every reload
export default async function loadStyles() {
	const { default: styles } = await import(new URL("styles.js", dist));

	return { rules: readFileSync(new URL("styles.css", dist), "utf-8"), styles };
}
