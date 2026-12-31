import { expect, languages, test } from './test.mjs';

const htmlLanguages = { en: 'en-US', pt: 'pt-BR' };

for (const { language, path } of languages)
	test.describe(`page in ${language}`, () => {
		test('has every section and item', async ({ page }) => {
			const { default: content } = await import(`../../src/i18n/${language}.mjs`);
			const { args } = content;

			await page.goto(path);

			await expect(page).toHaveTitle(args.title);
			await expect(page.locator('html')).toHaveAttribute('lang', htmlLanguages[language]);
			await expect(page.locator('.p-name')).toHaveText(args.name);
			await expect(page.locator('#list-projects > ol > li')).toHaveCount(args.projectsList.length);
			await expect(page.locator('.p-experience')).toHaveCount(args.jobList.length);
			await expect(page.locator('.p-education')).toHaveCount(args.academicList.length);
			await expect(page.locator('article')).toHaveCount(args.articlesAndPostsList.length);
		});

		test('uses every style and has no undefined', async ({ page }) => {
			const { default: styles } = await import('../../dist/styles.js');

			await page.goto(path);

			const html = await page.locator('html').evaluate((element) => {
				element.querySelectorAll('style').forEach((style) => style.remove());
				return element.outerHTML;
			});
			const unused = Object.entries(styles)
				.filter(([, value]) => !value.split(' ').some((name) => html.includes(name)))
				.map(([name]) => name);

			expect(html).not.toMatch(/undefined|\[object |NaN/);
			expect(unused).toEqual([]);
		});

		test('loads without errors', async ({ page }) => {
			const errors = [];
			page.on('pageerror', (error) => errors.push(error.message));
			page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));

			await page.goto(path, { waitUntil: 'load' });

			expect(errors).toEqual([]);
		});

		// A missing file answers with the home page, so the type is what tells it
		test('only references files that exist', async ({ page, request }) => {
			await page.goto(path);

			const urls = await page.evaluate(() => {
				const attributes = ['src', 'srcset', 'href'];
				const values = [...document.querySelectorAll('[src], [srcset], [href]')].flatMap((element) =>
					attributes.map((name) => element.getAttribute(name)).filter(Boolean)
				);
				const files = values.map((value) => new URL(value, location.href));

				return [...new Set(files.filter(({ origin }) => origin === location.origin).map(String))];
			});
			const missing = [];

			for (const url of urls) {
				const response = await request.get(url);
				if (response.headers()['content-type'] === 'text/html') missing.push(url);
			}

			expect(urls.length).toBeGreaterThan(40);
			expect(missing).toEqual([]);
		});

		test('has contacts that can be opened', async ({ page }) => {
			await page.goto(path);

			const links = await page
				.locator('.p-contact a')
				.evaluateAll((elements) => elements.map(({ href }) => href));

			for (const link of links) expect(link).toMatch(/^(https:\/\/|mailto:.+@|tel:\+?\d+$)/);
		});

		test('describes the person to search engines', async ({ page }) => {
			await page.goto(path);

			const json = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());

			expect(json).toMatchObject({ '@type': 'Person', name: await page.locator('.p-name').textContent() });
			await expect(page.locator('#list-projects dd.p-skill').first()).toBeAttached();
		});
	});

test('both languages have the same texts', async () => {
	const { default: pt } = await import('../../src/i18n/pt.mjs');
	const { default: en } = await import('../../src/i18n/en.mjs');

	expect(Object.keys(en.args).sort()).toEqual(Object.keys(pt.args).sort());
});

test('answers the urls like the CDN', async ({ request }) => {
	for (const [url, language] of [
		['/', 'pt-BR'],
		['/en', 'en-US'],
		['/en/', 'en-US'],
		['/does-not-exist', 'pt-BR'],
	]) {
		const response = await request.get(url);
		expect(await response.text(), url).toContain(`<html lang="${language}"`);
	}
});
