import { expect, languages, test } from './test.mjs';

const scrollTop = (list) => list.evaluate((element) => element.scrollTop);
const scrollLeft = (list) => list.evaluate((element) => element.scrollLeft);

for (const { language, path } of languages)
	test.describe(`interactions in ${language}`, () => {
		test.beforeEach(({ page }) => page.goto(path, { waitUntil: 'load' }));

		for (const id of ['list-projects', 'list-experiences', 'list-courses'])
			test(`the buttons scroll ${id}`, async ({ page }) => {
				const list = page.locator(`#${id} > ol`);
				const [recent, previous] = await page.locator(`#${id} > button`).all();

				await previous.click();
				await expect.poll(() => scrollTop(list)).toBeGreaterThan(50);

				await recent.click();
				await expect.poll(() => scrollTop(list)).toBe(0);
			});

		test('an experience opens and closes', async ({ page }) => {
			const experience = page.locator('.p-experience').first();
			const text = experience.locator('details > p');

			await expect(text).toBeHidden();
			await experience.locator('summary').click();
			await expect(text).toBeVisible();
			await experience.locator('summary').click();
			await expect(text).toBeHidden();
		});

		test('a project opens', async ({ page }) => {
			const project = page.locator('#list-projects > ol > li').first();

			await project.locator('summary').click();
			await expect(project.locator('details > p')).toBeVisible();
		});

		test('the name of a category shows up on hover', async ({ page }) => {
			const category = page.locator('#list-projects dt').first();

			await expect(category).toHaveCSS('max-width', '0px');
			await page.locator('#list-projects dd').first().hover();
			await expect(category).toHaveCSS('max-width', '100%');
		});

		test('the wheel scrolls the articles to the side', async ({ page, isMobile }) => {
			test.skip(isMobile, 'the articles are stacked there');
			const articles = page.locator('main > section:last-of-type > ol');

			await articles.hover();
			await page.mouse.wheel(0, 100);
			await expect.poll(() => scrollLeft(articles)).toBeGreaterThan(50);
		});

		test('fits the screen', async ({ page }) => {
			const overflow = await page.evaluate(
				() => document.documentElement.scrollWidth - document.documentElement.clientWidth
			);

			expect(overflow).toBe(0);
		});

		test('prints every detail on white paper', async ({ page }) => {
			await page.emulateMedia({ colorScheme: 'dark', media: 'print' });
			await page.evaluate(() => window.dispatchEvent(new Event('beforeprint')));

			await expect(page.locator('details:not([open])')).toHaveCount(0);
			await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
			await expect(page.locator('button').first()).toBeHidden();
		});
	});

for (const [colorScheme, background, text, link] of [
	['light', 'rgb(255, 255, 255)', 'rgb(0, 0, 0)', 'rgb(0, 0, 238)'],
	['dark', 'rgb(0, 0, 0)', 'rgb(255, 255, 255)', 'rgb(158, 158, 255)'],
])
	test(`${colorScheme} theme keeps the links with the browser color`, async ({ page }) => {
		await page.emulateMedia({ colorScheme });
		await page.goto('/');

		await expect(page.locator('body')).toHaveCSS('background-color', background);
		await expect(page.locator('h1')).toHaveCSS('color', text);
		await expect(page.locator('.p-contact a').first()).toHaveCSS('color', link);
	});
