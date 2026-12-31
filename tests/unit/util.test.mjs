import assert from 'node:assert/strict';
import { afterEach, describe, it } from 'node:test';

import util from '../../src/i18n/util.mjs';

const { calculateDays, getCurrentCompany, getExpertise, pieChart, toIsoMonth } = util;

describe('calculateDays', () => {
	const timezone = process.env.TZ;

	afterEach(() => {
		if (timezone === undefined) delete process.env.TZ;
		else process.env.TZ = timezone;
	});

	it('counts the days between two dates', () => {
		assert.equal(calculateDays([2024, 0, 1], [2024, 0, 31]), 30);
	});

	it('returns zero for the same date', () => {
		assert.equal(calculateDays([2024, 0], [2024, 0]), 0);
	});

	it('ignores the order of the dates', () => {
		assert.equal(calculateDays([2024, 5], [2023, 5]), calculateDays([2023, 5], [2024, 5]));
	});

	it('counts the leap day', () => {
		assert.equal(calculateDays([2024, 1, 1], [2024, 2, 1]), 29);
	});

	// The daylight saving time of São Paulo ended in this period
	for (const tz of ['UTC', 'America/Sao_Paulo', 'Asia/Tokyo'])
		it(`returns the same result in ${tz}`, () => {
			process.env.TZ = tz;
			assert.equal(calculateDays([2017, 10], [2018, 5]), 212);
		});
});

describe('toIsoMonth', () => {
	it('writes the month with two digits', () => {
		assert.equal(toIsoMonth(2025, 2), '2025-02');
		assert.equal(toIsoMonth(2025, 11), '2025-11');
	});
});

describe('getCurrentCompany', () => {
	const past = { company: 'Past', roles: new Map([['Developer', [[2020, 1], [2021, 1]]]]) };
	const current = { company: 'Current', roles: new Map([['Lead', [[2022, 1]]], ['Developer', [[2021, 1], [2022, 1]]]]) };

	it('finds the job without an end', () => {
		assert.equal(getCurrentCompany([past, current]), 'Current');
	});

	it('returns nothing when every job ended', () => {
		assert.equal(getCurrentCompany([past]), undefined);
	});
});

describe('getExpertise', () => {
	it('returns the words in bold without the job', () => {
		const aboutMe = 'A <strong>developer</strong> of <strong>AWS, Rust,</strong> and <strong>Vue</strong>.';

		assert.deepEqual(getExpertise({ aboutMe, job: 'Developer' }), ['AWS', 'Rust', 'Vue']);
	});
});

describe('pieChart.getCoordinatesForPercent', () => {
	for (const [percent, expected] of [
		[0, ['2.500', '1.500']],
		[0.25, ['1.500', '2.500']],
		[0.5, ['0.500', '1.500']],
		[0.75, ['1.500', '0.500']],
	])
		it(`puts ${percent * 100}% on the edge of the circle`, () => {
			assert.deepEqual(pieChart.getCoordinatesForPercent(percent), expected);
		});

	it('ends where it starts', () => {
		assert.deepEqual(pieChart.getCoordinatesForPercent(1), pieChart.getCoordinatesForPercent(0));
	});
});
