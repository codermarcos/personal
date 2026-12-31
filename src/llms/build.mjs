// Runs after webpack, because the content reads the styles from dist
import { writeFile } from 'node:fs/promises';

import en from '../i18n/en.mjs';
import pt from '../i18n/pt.mjs';
import { getLlmsTxt, getResume } from './markdown.mjs';

const files = {
	'index.html.md': getResume(pt),
	'en/index.html.md': getResume(en),
	'llms.txt': getLlmsTxt([en, pt]),
};

await Promise.all(
	Object.entries(files).map(([file, text]) =>
		writeFile(new URL(`../../dist/${file}`, import.meta.url), text)
	)
);
