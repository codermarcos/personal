import { test as base } from '@playwright/test';

export { expect } from '@playwright/test';

export const languages = [
	{ language: 'pt', path: '/' },
	{ language: 'en', path: '/en/' },
];

const pixel = Buffer.from(
	'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAAAAAA6fptVAAAACklEQVR4nGNoAAAAggCBd81ytgAAAABJRU5ErkJggg==',
	'base64'
);

// The real photo never gets into screenshots, traces or reports
export const test = base.extend({
	page: async ({ page }, use) => {
		await page.route('**/images/profile*', (route) =>
			route.fulfill({ body: pixel, contentType: 'image/png' })
		);
		await use(page);
	},
});
