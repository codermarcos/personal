import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { loadCloudFrontFunction } from '../cloudfront-function.mjs';

const handler = await loadCloudFrontFunction();

describe('CloudFront function', () => {
	for (const [uri, expected] of [
		['/', '/'],
		['/en', '/en/index.html'],
		['/en/', '/en/index.html'],
		['/en/index.html', '/en/index.html'],
		['/index.js', '/index.js'],
		['/images/companies/loft.webp', '/images/companies/loft.webp'],
	])
		it(`rewrites ${uri} to ${expected}`, () => {
			assert.equal(handler({ request: { uri } }).uri, expected);
		});

	it('keeps the rest of the request', () => {
		const request = { method: 'GET', querystring: { source: { value: 'pwa' } }, uri: '/en' };

		assert.deepEqual({ ...handler({ request }) }, { ...request, uri: '/en/index.html' });
	});
});
