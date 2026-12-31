import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import getContent, { translate } from '../../src/i18n/translate.mjs';

describe('translate', () => {
	it('picks the text of the language', () => {
		assert.equal(translate({ en: 'Hi', pt: 'Oi' }, 'pt'), 'Oi');
		assert.equal(translate({ en: 'Hi', pt: 'Oi' }, 'en'), 'Hi');
	});

	it('translates inside lists and objects', () => {
		assert.deepEqual(translate([{ title: { en: 'Hi', pt: 'Oi' } }], 'en'), [{ title: 'Hi' }]);
	});

	it('keeps what is not translated', () => {
		const value = { date: { month: 2, year: 2024 }, end: null, name: 'personal', tags: ['aws'] };

		assert.deepEqual(translate(value, 'pt'), value);
	});
});

describe('getContent', () => {
	it('has the roles of each experience by name', async () => {
		const { jobList } = await getContent('pt', { search: '' });
		const { roles } = jobList.find(({ company }) => company === 'Loft');

		assert.deepEqual([...roles], [['Engenheiro de software', [[2022, 4], [2023, 3]]]]);
	});
});
