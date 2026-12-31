import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { getLlmsTxt, getResume } from '../../src/llms/markdown.mjs';

const content = {
	description: 'Someone who\n\t\twrites code.',
	args: {
		aboutMe: 'I am a <strong>developer</strong> that \
			likes <strong>Rust</strong>.',
		academic: 'Education',
		academicList: [
			{ end: 'In progress', start: { month: 2, year: 2024 }, summary: { course: 'Math', school: 'School A' } },
			{ end: { month: 12, year: 2016 }, start: { month: 1, year: 2014 }, summary: { course: 'Code', school: 'School B' } },
		],
		address: { cep: '00000000', city: 'City', state: 'ST', street: 'Secret street' },
		articlesAndPosts: 'Articles',
		articlesAndPostsList: [
			{ date: { month: 3, year: 2024 }, link: 'https://example.com/post', platform: 'Blog', title: 'A post' },
		],
		contacts: {
			github: { href: 'https://github.com/nick', text: 'github.com/nick' },
			gmail: { href: 'mailto:nick@example.com', text: 'nick@example.com' },
			linkedin: { href: 'https://www.linkedin.com/in/nick', text: 'linkedin.com/in/nick' },
			phone: { href: 'tel:5500', text: '55 00' },
		},
		currently: 'Currently',
		experiences: 'Experience',
		job: 'Developer',
		jobList: [
			{ company: 'Now Inc', details: 'First line\nsecond line.', roles: new Map([['Lead', [[2025, 2]]]]) },
			{ company: 'Past Inc', details: '', roles: new Map([['Senior', [[2022, 1], [2025, 2]]], ['Junior', [[2020, 12], [2022, 1]]]]) },
		],
		language: 'en-US',
		monthsOfYear: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
		name: 'Some One',
		nick: 'nick',
		pages: { 'en-US': 'https://example.com/en/', 'pt-BR': 'https://example.com/' },
		projects: 'Projects',
		projectsList: [
			{ date: { month: 11, year: 2025 }, summary: { description: 'A tool.', name: 'org/tool' }, tags: { category: ['work'], technology: ['rust', 'css'] } },
		],
	},
};

describe('getResume', () => {
	it('has everything that is in the page', () => {
		assert.equal(
			getResume(content),
			`# Some One (nick)

> Someone who writes code.

- Developer, Now Inc
- City - ST
- <https://example.com/en/>
- [linkedin.com/in/nick](https://www.linkedin.com/in/nick)
- [github.com/nick](https://github.com/nick)

I am a **developer** that likes **Rust**.

## Experience

### Now Inc

- Lead: Feb 2025 - Currently

First line second line.

### Past Inc

- Senior: Jan 2022 - Feb 2025
- Junior: Dec 2020 - Jan 2022

## Projects

- **org/tool** (Nov 2025): A tool.
  - category: work; technology: rust, css

## Education

- Math, School A: Feb 2024 - In progress
- Code, School B: Jan 2014 - Dec 2016

## Articles

- [A post](https://example.com/post): Blog, Mar 2024
`
		);
	});
});

describe('getLlmsTxt', () => {
	it('links the resume in each language', () => {
		const portuguese = { ...content, args: { ...content.args, experiences: 'Experiências', language: 'pt-BR' } };

		assert.equal(
			getLlmsTxt([content, portuguese]),
			`# Some One (nick)

> Someone who writes code.

- Developer, Now Inc
- City - ST
- <https://example.com/en/>
- [linkedin.com/in/nick](https://www.linkedin.com/in/nick)
- [github.com/nick](https://github.com/nick)

## Resume

- [English](https://example.com/en/index.html.md): Experience, Projects, Education, Articles
- [Português](https://example.com/index.html.md): Experiências, Projects, Education, Articles

## Articles

- [A post](https://example.com/post): Blog, Mar 2024
`
		);
	});

	it('leaves the company out when there is no current job', () => {
		const [, past] = content.args.jobList;

		assert.match(getLlmsTxt([{ ...content, args: { ...content.args, jobList: [past] } }]), /^- Developer$/m);
	});
});
