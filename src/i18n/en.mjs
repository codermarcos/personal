import common from "./common.mjs";
import getContent from "./translate.mjs";
import loadStyles from "./styles.mjs";
import util from "./util.mjs";

const description =
	"Marcos Gonçalves or codermarcos is a software engineer who loves challenges and solving problems. Here is a brief overview of his career.";
const monthsOfYear = [
	"Jan",
	"Feb",
	"Mar",
	"Apr",
	"May",
	"Jun",
	"Jul",
	"Aug",
	"Sep",
	"Oct",
	"Nov",
	"Dec",
];

const durations = {
	days: "days",
	years: "years",
	months: "months",
};

const content = await getContent("en", new URL(import.meta.url));

export default {
	...(await loadStyles()),
	util,
	description,
	meta: {
		ogLocale: "en_US",
		ogTitle: "codermarcos - Experiences of Marcos Gonçalves De Carvalho",
		keywords:
			"codermarcos, Marcos Gonçalves De Carvalho, Frontend, Backend, Devops, Programmer, Developer, Engineer",
	},
	args: {
		...common,
		...content,
		...durations,
		title: "codermarcos - Site oficial de Marcos Gonçalves De Carvalho",
		job: "Software engineer",
		language: "en-US",
		from: "From",
		to: "To",
		seeRecent: "see recent",
		seePrevious: "see previous",
		articlesAndPosts: "Articles and posts",
		projects: "Projects",
		academic: "Education",
		experiences: "Experience",
		photoAlt: "Photo Marcos Gonçalves (codermarcos)",
		aboutMe:
			"I am a <strong>software engineer</strong> passionate about technology, always seeking knowledge and challenges. \
			With extensive experience in software development, I am driven by the desire to learn and share knowledge. These have been my main motivations: \
			🔀 Knowledge Sharing and collaboration. I value sharing insights with colleagues and industry professionals. \
			❤️ Passion for Technology I am motivated by innovation and the positive impact that technology can have on people and organizations. \
			🔗 Professional Connections I aim to build lasting and meaningful relationships that go beyond the workplace. \
			Some of my expertise areas are <strong>Cloud Computing</strong>: Specialized in <strong>AWS</strong>, with experience in <strong>Infrastructure as Code (IaC)</strong> tools such as <strong>Terraform, Pulumi, AWS CloudFormation,</strong> and <strong>AWS CDK</strong>. \
			<strong>Backend Development</strong>: Deep knowledge of <strong>Node.js</strong>, with experience in <strong>Python</strong> and a strong passion for <strong>Rust</strong>. \
			<strong>Frontend Development</strong>: Experienced with frameworks and libraries like <strong>React, Preact, Angular, AngularJS</strong>, and <strong>Vue</strong>. \
			I have always been looking for opportunities to learn, grow, and contribute to innovative projects and dynamic teams.",
		skillZone: "Branches of learning",
		skillZoneDescription:
			"My branches of learning splited into pizza chart 4/8 to Frontend, 1/8 to Devops and 3/8 to Backend",
		currently: "Currently",
		monthsOfYear,
	},
};
