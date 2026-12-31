import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { it } from 'node:test';

import content from '../../src/i18n/content.mjs';

const { articlesAndPostsList, jobList, projectsList } = content;

function findTranslations(value, path = '') {
	if (typeof value !== 'object' || value === null) return [];
	if ('pt' in value || 'en' in value) return [{ path, ...value }];

	return Object.entries(value).flatMap(([key, item]) => findTranslations(item, `${path}/${key}`));
}

it('every translated text is in both languages', () => {
	const translations = findTranslations(content);
	const missing = translations.filter(({ pt, en }) => !pt?.trim() || !en?.trim());

	assert.ok(translations.length > projectsList.length);
	assert.deepEqual(missing, []);
});

it('no project is repeated', () => {
	const names = projectsList.map(({ summary }) => summary.name);

	assert.deepEqual(names.filter((name, index) => names.indexOf(name) !== index), []);
});

it('the projects go from the newest to the oldest', () => {
	const months = projectsList.map(({ date }) => date.year * 12 + date.month);

	assert.deepEqual(months, months.toSorted((a, b) => b - a));
});

it('every logo and article image exists', () => {
	const images = [...jobList.map(({ logo }) => logo), ...articlesAndPostsList.map(({ image }) => image)];
	const files = images.flatMap(([path, extension]) => [`${path}.${extension}`, `${path}.webp`]);
	const missing = files.filter((file) => !existsSync(new URL(`../../src/static${file}`, import.meta.url)));

	assert.deepEqual(missing, []);
});
