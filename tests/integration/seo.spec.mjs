import { readdir, readFile } from 'node:fs/promises';
import { extname } from 'node:path';

import { expect, languages, test } from './test.mjs';

const { default: common } = await import('../../src/i18n/common.mjs');

const locales = { en: 'en-US', pt: 'pt-BR' };
const { address, contacts_raw, pages, site } = common;

const readContent = async (language) => (await import(`../../src/i18n/${language}.mjs`)).default;
const toPath = (url) => url.replace(site, '/');

for (const { language, path } of languages)
	test.describe(`search engines and LLMs in ${language}`, () => {
		const pageUrl = pages[locales[language]];

		test.beforeEach(({ page }) => page.goto(path));

		test('has a single address and links its translation', async ({ page }) => {
			const alternates = await page
				.locator('head > link[hreflang]')
				.evaluateAll((links) => links.map(({ href, hreflang }) => [hreflang, href]));

			expect(toPath(pageUrl)).toBe(path);
			await expect(page.locator('head > link[rel="canonical"]')).toHaveAttribute('href', pageUrl);
			await expect(page.locator('head > meta[property="og:url"]')).toHaveAttribute('content', pageUrl);
			expect(alternates).toEqual([
				['pt', pages['pt-BR']],
				['en', pages['en-US']],
				['x-default', pages['en-US']],
			]);
		});

		test('has the titles in its language', async ({ page }) => {
			const { args, meta } = await readContent(language);
			const word = { en: 'Experiences', pt: 'Experiências' }[language];

			expect(args.title).toContain(word);
			expect(meta.ogTitle).toContain(word);
			await expect(page.locator('main h2')).toHaveText([
				args.skillZone,
				args.projects,
				args.experiences,
				args.academic,
			]);
		});

		test('describes the person', async ({ page }) => {
			const { args, description } = await readContent(language);
			const text = await page.locator('script[type="application/ld+json"]').textContent();
			const { hasPart, mainEntity, ...profile } = JSON.parse(text);

			expect(profile).toMatchObject({ '@type': 'ProfilePage', inLanguage: locales[language], url: pageUrl });
			expect(mainEntity).toMatchObject({
				'@id': `${site}#person`,
				'@type': 'Person',
				description,
				image: `${site}images/profile.jpg`,
				jobTitle: args.job,
				name: args.name,
				worksFor: { name: args.jobList[0].company },
			});
			expect(mainEntity.knowsAbout).toEqual(expect.arrayContaining(['AWS', 'Node.js', 'React', 'Terraform']));
			expect(mainEntity.knowsAbout).not.toContain(args.job.toLowerCase());
			expect(hasPart.map(({ url }) => url)).toEqual(args.articlesAndPostsList.map(({ link }) => link));
			// They aren't written in the page
			for (const hidden of [address.street, address.cep]) expect(text).not.toContain(hidden);
			await expect(page.locator('#list-projects dd.p-skill').first()).toBeAttached();
		});

		test('has dates that a machine can read', async ({ page }) => {
			const dates = await page
				.locator('time')
				.evaluateAll((elements) => elements.map(({ dateTime }) => dateTime));

			expect(dates.filter((date) => !/^(\d{4}-(0[1-9]|1[0-2])|P\d+D)$/.test(date))).toEqual([]);
		});

		test('has a version in Markdown', async ({ page, request }) => {
			const { args } = await readContent(language);
			const href = await page.locator('link[type="text/markdown"]').getAttribute('href');
			const response = await request.get(toPath(href));
			const text = await response.text();
			const names = [
				...args.projectsList.map(({ summary }) => `**${summary.name}**`),
				...args.jobList.map(({ company }) => `### ${company}`),
				...args.academicList.map(({ summary }) => `${summary.course}, ${summary.school}`),
				...args.articlesAndPostsList.map(({ link }) => link),
			];

			expect(response.headers()['content-type']).toBe('text/markdown; charset=utf-8');
			expect(names.filter((name) => !text.includes(name))).toEqual([]);
			expect(text).not.toMatch(/undefined|\[object |NaN|<\w+>/);
		});
	});

test('llms.txt links files that exist', async ({ page, request }) => {
	await page.goto('/');

	const response = await request.get(await page.locator('link[rel="describedby"]').getAttribute('href'));
	const text = await response.text();
	const resumes = [...text.matchAll(/\((\S+\.md)\)/g)].map(([, url]) => url);

	expect(response.headers()['content-type']).toBe('text/plain; charset=utf-8');
	expect(text).toMatch(/^# .+\n\n> .+\n/);
	expect(resumes).toEqual([`${pages['en-US']}index.html.md`, `${pages['pt-BR']}index.html.md`]);
	for (const url of resumes) expect((await request.get(toPath(url))).status(), url).toBe(200);
});

test('the files for LLMs have no private contact', async ({ request }) => {
	for (const file of ['/llms.txt', '/index.html.md', '/en/index.html.md']) {
		const text = await (await request.get(file)).text();

		for (const contact of [address.street, address.cep, ...Object.values(contacts_raw)])
			expect(text, file).not.toContain(contact);
	}
});

test('robots.txt and the sitemap have the right addresses', async ({ request }) => {
	const robots = await (await request.get('/robots.txt')).text();
	const sitemap = await (await request.get('/sitemap.xml')).text();
	const urls = [...sitemap.matchAll(/<loc>(.+?)<\/loc>/g)].map(([, url]) => url);

	expect(robots).toMatch(new RegExp(`^Sitemap: ${site}sitemap.xml\\s*$`, 'm'));
	expect(urls).toEqual(Object.values(pages));
});

// Terraform fails when it doesn't know the type of a file
test('the deploy knows the type of every file', async () => {
	const terraform = await readFile(new URL('../../iac/main.tf', import.meta.url), 'utf8');
	const [, mappings] = terraform.match(/mime_type_mappings = \{([^}]+)\}/);
	const known = [...mappings.matchAll(/(\w+)\s*=/g)].map(([, extension]) => `.${extension}`);
	const files = await readdir(new URL('../../dist', import.meta.url), { recursive: true, withFileTypes: true });
	const extensions = new Set(files.filter((file) => file.isFile()).map(({ name }) => extname(name)));

	expect([...extensions].filter((extension) => !known.includes(extension))).toEqual([]);
});
