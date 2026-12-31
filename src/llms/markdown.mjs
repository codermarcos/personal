// The texts of the site in Markdown, for the assistants that read it. The phone,
// the email and the street stay only in the page.
import util from '../i18n/util.mjs';

const languageNames = { 'en-US': 'English', 'pt-BR': 'Português' };

const toLine = (text) => text.replace(/\s+/g, ' ').trim();
const toMarkdown = (html) => toLine(html.replace(/<\/?strong>/g, '**'));
const toList = (items) => items.map((item) => `- ${item}`).join('\n');
const toDocument = (blocks) => `${blocks.filter(Boolean).join('\n\n')}\n`;

const toDate = (args, year, month) => `${args.monthsOfYear[month - 1]} ${year}`;

function getIntroduction({ args, description }) {
	const { address, contacts, job, jobList, language, name, nick, pages } = args;
	const company = util.getCurrentCompany(jobList);

	return [
		`# ${name} (${nick})`,
		`> ${toLine(description)}`,
		toList([
			company ? `${job}, ${company}` : job,
			`${address.city} - ${address.state}`,
			`<${pages[language]}>`,
			`[${contacts.linkedin.text}](${contacts.linkedin.href})`,
			`[${contacts.github.text}](${contacts.github.href})`,
		]),
	];
}

function getArticles({ args }) {
	const { articlesAndPosts, articlesAndPostsList } = args;

	return [
		`## ${articlesAndPosts}`,
		toList(
			articlesAndPostsList.map(
				({ date, link, platform, title }) =>
					`[${title}](${link}): ${platform}, ${toDate(args, date.year, date.month)}`
			)
		),
	];
}

function getExperiences(args) {
	return args.jobList.flatMap(({ company, details, roles }) => [
		`### ${company}`,
		toList(
			[...roles].map(([role, [start, end]]) => {
				const endText = end ? toDate(args, ...end) : args.currently;

				return `${role}: ${toDate(args, ...start)} - ${endText}`;
			})
		),
		toLine(details),
	]);
}

function getProjects(args) {
	return args.projectsList.map(({ date, summary, tags }) => {
		const categories = Object.entries(tags).map(([type, values]) => `${type}: ${values.join(', ')}`);

		return [
			`**${summary.name}** (${toDate(args, date.year, date.month)}): ${toLine(summary.description)}`,
			`  - ${categories.join('; ')}`,
		].join('\n');
	});
}

function getCourses(args) {
	return args.academicList.map(({ end, start, summary }) => {
		const endText = typeof end === 'string' ? end : toDate(args, end.year, end.month);

		return `${summary.course}, ${summary.school}: ${toDate(args, start.year, start.month)} - ${endText}`;
	});
}

// Everything that is in the page
export function getResume(content) {
	const { args } = content;

	return toDocument([
		...getIntroduction(content),
		toMarkdown(args.aboutMe),
		`## ${args.experiences}`,
		...getExperiences(args),
		`## ${args.projects}`,
		toList(getProjects(args)),
		`## ${args.academic}`,
		toList(getCourses(args)),
		...getArticles(content),
	]);
}

// The index, in the format of https://llmstxt.org. The first language is the one of its texts
export function getLlmsTxt(contents) {
	const [main] = contents;

	return toDocument([
		...getIntroduction(main),
		'## Resume',
		toList(
			contents.map(({ args }) => {
				const sections = [args.experiences, args.projects, args.academic, args.articlesAndPosts];

				return `[${languageNames[args.language]}](${args.pages[args.language]}index.html.md): ${sections.join(', ')}`;
			})
		),
		...getArticles(main),
	]);
}
