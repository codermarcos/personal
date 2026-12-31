import { expect, test } from './test.mjs';

const { default: pt } = await import('../../src/i18n/pt.mjs');
const { default: en } = await import('../../src/i18n/en.mjs');

const byName = (a, b) => a.name.localeCompare(b.name);

test('both languages have the same keys', () => {
	expect(Object.keys(en.args).sort()).toEqual(Object.keys(pt.args).sort());
});

test('both languages have the same projects', () => {
	const projects = ({ args }) =>
		args.projectsList.map(({ summary, date, tags }) => ({ name: summary.name, date, tags })).sort(byName);

	expect(projects(en)).toEqual(projects(pt));
});

test('no project is repeated', () => {
	for (const { args } of [pt, en]) {
		const names = args.projectsList.map(({ summary }) => summary.name);
		expect(names.filter((name, index) => names.indexOf(name) !== index)).toEqual([]);
	}
});

test('both languages have the same experiences', () => {
	const experiences = ({ args }) =>
		args.jobList.map(({ company, details, logo, roles }) => ({
			company,
			hasDetails: details !== '',
			logo,
			periods: [...roles.values()],
		}));

	expect(experiences(en)).toEqual(experiences(pt));
});

test('both languages have the same courses and articles', () => {
	const others = ({ args }) => ({
		articles: args.articlesAndPostsList.map(({ date, image, link }) => ({ date, image, link })),
		courses: args.academicList.map(({ start, summary }) => ({ school: summary.school, start })),
	});

	expect(others(en)).toEqual(others(pt));
});
