// Replaces every { pt, en } with the text of the language
export function translate(value, language) {
	if (Array.isArray(value)) return value.map((item) => translate(item, language));
	if (typeof value !== "object" || value === null) return value;
	if ("pt" in value) return value[language];

	return Object.fromEntries(
		Object.entries(value).map(([key, item]) => [key, translate(item, language)]),
	);
}

// The dev server only reloads the file of the language, with a new query in its
// url. Using the same query here reloads the content too.
export default async function getContent(language, { search }) {
	const { default: content } = await import(`./content.mjs${search}`);
	const { jobList, ...lists } = translate(content, language);

	return {
		...lists,
		jobList: jobList.map(({ roles, ...job }) => ({
			...job,
			roles: new Map(roles.map(({ name, period }) => [name, period])),
		})),
	};
}
