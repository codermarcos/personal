const styles = await (import("../../dist/styles.js").then((m) => m.default));
import { readFileSync } from "node:fs";
import common from "./common.mjs";
import util from "./util.mjs";

const rules = readFileSync(new URL("../../dist/styles.css", import.meta.url), "utf-8");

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

const { nick, address, contacts_raw } = common;

export default {
	util,
	rules,
	styles,
	description,
	meta: {
		ogLocale: "en_US",
		ogTitle: "codermarcos - Experiences of Marcos Gonçalves De Carvalho",
		keywords:
			"codermarcos, Marcos Gonçalves De Carvalho, Frontend, Backend, Devops, Programmer, Developer, Engineer",
	},
	args: {
		...common,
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
		contacts: {
			linkedin: {
				text: `linkedin.com/in/${nick}`,
				href: `https://www.linkedin.com/in/${nick}`,
			},
			github: {
				text: `github.com/${nick}`,
				href: `https://github.com/${nick}`,
			},
			gmail: {
				text: contacts_raw.email,
				href: `mailto:${contacts_raw.email}`,
			},
			phone: {
				text: contacts_raw.phone,
				href: `tel:${contacts_raw.phone.replace(/[^0-9]+/g, "")}`,
			},
			maps: {
				text: `${address.city} - ${address.state}`,
				href: address.url,
			},
		},
		skillZone: "Branches of learning",
		skillZoneDescription:
			"My branches of learning splited into pizza chart 4/8 to Frontend, 1/8 to Devops and 3/8 to Backend",
		currently: "Currently",
		monthsOfYear,
		articlesAndPostsList: [
			{
				image: [
					"/images/articles/dev-to-2024-3-what-is-a-good-message-and-size-for-a-commit",
					"jpg",
					"image/jpg",
				],
				link: "https://dev.to/codermarcos/what-is-a-good-message-and-size-for-a-commit-2edd",
				title: "What is a good message and size for a commit?",
				platform: "Dev.to",
				date: {
					year: 2024,
					month: 3,
				},
			},
			{
				image: [
					"/images/articles/linkedin-2020-7-outras-realidades-nos-navegadores",
					"jpg",
					"image/jpg",
				],
				link: "https://www.linkedin.com/pulse/outras-realidades-nos-navegadores-marcos-gon%C3%A7alves-de-carvalho-junior/",
				title: "Outras realidades nos Navegadores",
				platform: "LinkedIn",
				date: {
					year: 2020,
					month: 7,
				},
			},
			{
				image: [
					"/images/articles/medium-2018-5-o-que-e-proxy-no-javascript",
					"png",
					"image/png",
				],
				link: "https://medium.com/frontend-quest/o-que-%C3%A9-proxy-no-javascript-b95be3d78109",
				title: "O que é Proxy no Javascript?",
				platform: "Medium",
				date: {
					year: 2018,
					month: 5,
				},
			},
			{
				image: [
					"/images/articles/medium-2018-5-arrow-functions-vs-functions",
					"jpg",
					"image/png",
				],
				link: "https://medium.com/frontend-quest/arrow-functions-vs-functions-9048ec12b5c6",
				title: "Arrow functions vs Functions",
				platform: "Medium",
				date: {
					year: 2018,
					month: 5,
				},
			},
		],
		projectsList: [
			{
				summary: {
					name: "ifood/app-separator",
					description:
						"Web application used by order pickers working in stores to separate and prepare customer orders.",
				},
				details: "",
				date: { year: 2025, month: 11 },
				tags: {
					company: ["ifood"],
					category: ["work"],
					technology: [
						"next",
						"typescript",
						"react",
						"react query",
						"websockets",
					],
				},
			},
			{
				summary: {
					name: "ifood/dynamic-capacity",
					description:
						"Small contribution to the worker responsible for applying capacity reductions and persisting historical records.",
				},
				details: "",
				date: { year: 2025, month: 10 },
				tags: {
					company: ["ifood"],
					category: ["work"],
					technology: ["golang", "pandas"],
				},
			},
			{
				summary: {
					name: "ifood/zoro-capacity-reducer",
					description:
						"Contribution to the heuristic that reduced operational capacity based on SLA and NSU metrics.",
				},
				details: "",
				date: { year: 2025, month: 11 },
				tags: {
					company: ["ifood"],
					category: ["work"],
					technology: ["python", "pandas"],
				},
			},
			{
				summary: {
					name: "ifood/zoro-capacity-planner",
					description:
						"Contribution to the heuristic that defined maximum capacity using historical data.",
				},
				details: "",
				date: { year: 2025, month: 11 },
				tags: {
					company: ["ifood"],
					category: ["work"],
					technology: ["python", "pandas", "light gbm"],
				},
			},
			{
				summary: {
					name: "ifood/backoffice",
					description:
						"Contribution across multiple microfrontends and BFFs that compose the iFood backoffice, used by internal employees to manage operations.",
				},
				details: "",
				date: { year: 2025, month: 2 },
				tags: {
					company: ["ifood"],
					category: ["work"],
					cloud: ["aws"],
					technology: [
						"typescript",
						"node",
						"next",
						"react",
						"react query",
						"webpack",
						"module federation",
						"graphql",
						"cypress",
					],
				},
			},
			{
				summary: {
					name: "ifood/partner-portal",
					description:
						"Contribution across multiple microfrontends that compose the iFood partner portal, used by restaurants and markets to manage orders, menus, and other business features.",
				},
				details: "",
				date: { year: 2025, month: 1 },
				tags: {
					company: ["ifood"],
					category: ["work"],
					technology: [
						"typescript",
						"node",
						"react",
						"react query",
						"webpack",
						"module federation",
						"graphql",
						"cypress",
					],
				},
			},
			{
				summary: {
					name: "ifood/rag",
					description:
						"Contribution to automation scripts for ingesting internal library documentation, later used by LLM-based search systems.",
				},
				details: "",
				date: { year: 2025, month: 3 },
				tags: {
					company: ["ifood"],
					category: ["work"],
					technology: ["python"],
				},
			},
			{
				summary: {
					name: "ifood/ifood-design-system",
					description: "Component library used across multiple iFood products.",
				},
				details: "",
				date: { year: 2025, month: 4 },
				tags: {
					company: ["ifood"],
					category: ["work"],
					technology: ["typescript", "react"],
				},
			},
			{
				summary: {
					name: "gulpjs/interpret",
					description:
						"A little contribution for a package that is used by webpack it is to make webpack suport the new version of SWC.",
				},
				details: "",
				date: { year: 2024, month: 4 },
				tags: { category: ["community"], technology: ["javascript"] },
			},
			{
				summary: {
					name: "node-pg-migrate",
					description:
						"A little contribuition for a node package that is used to make database migrations.",
				},
				details: "",
				date: { year: 2024, month: 4 },
				tags: { category: ["community"], technology: ["javascript"] },
			},
			{
				summary: {
					name: "git-ai",
					description:
						"A package that generates commit messages and pull requests based on their diff and related tasks.",
				},
				details: "",
				date: { year: 2024, month: 3 },
				tags: { category: ["community"], technology: ["rust"] },
			},
			{
				summary: {
					name: "rust-key-logger",
					description:
						"A project to study more about the low levels api of each OS.",
				},
				details: "",
				date: { year: 2024, month: 2 },
				tags: { category: ["study"], technology: ["rust"] },
			},
			{
				summary: {
					name: "arena-commerce-ai",
					description:
						"A chat that uses the open AI to anwser questions about products in that page.",
				},
				details: "",
				date: { year: 2023, month: 12 },
				tags: {
					company: ["arena"],
					category: ["work"],
					technology: ["typescript", "websockets", "vite", "preact"],
				},
			},
			{
				summary: {
					name: "arena-dashboard",
					description:
						"Migration of a dashboard which is used to create blogs and chats from a old version of React to Next.JS",
				},
				details: "",
				date: { year: 2023, month: 3 },
				tags: {
					company: ["arena"],
					category: ["work"],
					technology: [
						"typescript",
						"react",
						"redux",
						"next",
						"react query",
						"css",
						"jest",
					],
				},
			},
			{
				summary: {
					name: "model-book-frontend",
					description: "An application to store photos of models.",
				},
				details: "",
				date: { year: 2023, month: 6 },
				tags: {
					category: ["freelancer"],
					cloud: ["aws"],
					technology: [
						"typescript",
						"cdk",
						"lambda",
						"api gateway",
						"cloudfront",
						"cognito",
						"sqs",
						"sns",
						"s3",
					],
				},
			},
			{
				summary: {
					name: "model-book-backend",
					description:
						"Serveless backend application low cost to store photos of models with photo upload from client-side.",
				},
				details: "",
				date: { year: 2023, month: 6 },
				tags: {
					category: ["freelancer"],
					cloud: ["aws"],
					technology: [
						"typescript",
						"cdk",
						"lambda",
						"api gateway",
						"cloudfront",
						"cognito",
						"sqs",
						"sns",
						"s3",
					],
				},
			},
			{
				summary: {
					name: "backend-vende-mais",
					description:
						"A BFF (Backend for Frontend) for the seller's app that consumed the Salesforce API.",
				},
				details: "",
				date: { year: 2021, month: 8 },
				tags: {
					company: ["groove tech", "stone"],
					category: ["work"],
					technology: ["typescript", "docker", "k8s", "nest", "jest"],
				},
			},
			{
				summary: {
					name: "aplicativo-vende-mais",
					description:
						"An app built using React Native for the salespeople who sold insurance on the streets.",
				},
				details: "",
				date: { year: 2021, month: 8 },
				tags: {
					company: ["groove tech", "stone"],
					category: ["work"],
					technology: ["typescript", "react", "mobx", "jest", "k8s"],
				},
			},
			{
				summary: {
					name: "frozen",
					description:
						"A Progressive Web Application(PWA) used by the concierge in the company's laboratories.",
				},
				details: "",
				date: { year: 2020, month: 2 },
				tags: {
					company: ["dasa"],
					category: ["work"],
					technology: ["typescript", "docker", "react", "redux", "jest", "k8s"],
				},
			},
			{
				summary: {
					name: "automation-ui-orelhao",
					description:
						"Automation implemented in Cypress using BDD (Behavior-Driven Development) with automated report generation.",
				},
				details: "",
				date: { year: 2020, month: 5 },
				tags: {
					company: ["dasa"],
					category: ["work"],
					technology: ["typescript", "cypress"],
				},
			},
			{
				summary: {
					name: "band-aid",
					description:
						"A BFF (Backend for Frontend) used in the company's call centers to verify information about exams, prices, and insurance providers.",
				},
				details: "",
				date: { year: 2020, month: 5 },
				tags: {
					company: ["dasa"],
					category: ["work"],
					technology: [
						"k8s",
						"typescript",
						"cypress",
						"vue",
						"vuex",
						"express",
						"jest",
					],
					cloud: ["aws"],
				},
			},
			{
				summary: {
					name: "orelhao",
					description:
						"A web application used by operators in the company's call center to verify information about exams, prices, and insurance providers.",
				},
				details: "",
				date: { year: 2020, month: 5 },
				tags: {
					company: ["dasa"],
					category: ["work"],
					technology: [
						"docker",
						"k8s",
						"typescript",
						"cypress",
						"vue",
						"vuex",
						"jest",
					],
					cloud: ["aws"],
				},
			},
			{
				summary: {
					name: "argocd-infracommerce",
					description:
						"Implementation of a multi-cluster ArgoCD using Terraform with Helm.",
				},
				details: "",
				date: { year: 2022, month: 2 },
				tags: {
					company: ["groove tech", "infracommerce"],
					category: ["work"],
					technology: ["terraform", "k8s", "argocd"],
					cloud: ["azure"],
				},
			},
			{
				summary: {
					name: "jellyfish-webhook",
					description:
						"Involvement in the integration of Datadog with Jellyfish for Failure Rate and MTTR metrics.",
				},
				details: "",
				date: { year: 2022, month: 9 },
				tags: {
					company: ["loft"],
					category: ["work"],
					technology: ["pulumi", "typescript", "datadog", "jest", "jellyfish"],
					cloud: ["aws"],
				},
			},
			{
				summary: {
					name: "empire",
					description:
						"A monorepo that contains a significant portion of the company's front- end applications and tools to assist in development.",
				},
				details: "",
				date: { year: 2022, month: 4 },
				tags: {
					company: ["loft"],
					category: ["work"],
					technology: [
						"typescript",
						"react query",
						"next",
						"jest",
						"docker",
						"cypress",
						"k8s",
						"css",
					],
					cloud: ["aws"],
					service: ["cloudfront", "lambda", "iam", "s3"],
				},
			},
			{
				summary: {
					name: "actions",
					description:
						"Implementation of reusable workflows in GitHub Actions to be used across the entire company.",
				},
				details: "",
				date: { year: 2022, month: 8 },
				tags: {
					company: ["loft"],
					category: ["work"],
					technology: ["typescript"],
					cloud: ["aws"],
					service: ["lambda", "iam"],
				},
			},
			{
				summary: {
					name: "upper-site",
					description:
						"A conceptual website that I created for a company I co- founded with my partner.",
				},
				details: "",
				date: { year: 2021, month: 7 },
				tags: {
					category: ["study"],
					technology: ["typescript", "svg", "pug", "css"],
					cloud: ["aws"],
					service: ["cloudfront", "acm", "s3"],
				},
			},
			{
				summary: {
					name: "personal",
					description:
						"Project for this page using Pug, TypeScript, CSS-in -JS.",
				},
				details: "",
				date: { year: 2021, month: 7 },
				tags: {
					category: ["study"],
					technology: [
						"typescript",
						"terraform",
						"webpack",
						"svg",
						"pug",
						"css",
					],
					cloud: ["aws"],
					service: ["cloudfront", "acm", "s3"],
				},
			},
			{
				summary: {
					name: "simple-mask-money",
					description:
						"A npm package I created for input masking of currency type",
				},
				details: "",
				date: { year: 2017, month: 9 },
				tags: { category: ["study"], technology: ["rust", "html"] },
			},
			{
				summary: {
					name: "jornada-engenheiro-de-software",
					description: "A study roadmap for my mentees.",
				},
				details: "",
				date: { year: 2021, month: 10 },
				tags: {
					category: ["work"],
					technology: ["javascript", "node", "html", "css"],
				},
			},
			{
				summary: {
					name: "rust-simple-parser",
					description: "A HTML parser that I developed to study Rust.",
				},
				details: "",
				date: { year: 2020, month: 10 },
				tags: { category: ["study"], technology: ["rust", "html"] },
			},
			{
				summary: {
					name: "vue-cli",
					description:
						"A small contribution to the documentation on how to use Vue.js with http - server.",
				},
				details: "",
				date: { year: 2020, month: 10 },
				tags: { category: ["community"], technology: ["node", "vue"] },
			},
			{
				summary: {
					name: "react-typescript",
					description:
						"A React project to be used as a setup template for other projects.",
				},
				details: "",
				date: { year: 2020, month: 9 },
				tags: {
					category: ["study"],
					technology: ["typescript", "react", "redux", "redux sagas"],
				},
			},
			{
				summary: {
					name: "rust-live-md",
					description:
						"My second project in Rust, implementing a Markdown editor using a WebSocket API.",
				},
				details: "",
				date: { year: 2020, month: 7 },
				tags: {
					category: ["study"],
					technology: ["docker", "rust", "html", "css"],
				},
			},
			{
				summary: {
					name: "rust-sorting-algorithms",
					description:
						"My first project using Rust, implementing various sorting algorithms.",
				},
				details: "",
				date: { year: 2020, month: 7 },
				tags: { category: ["study"], technology: ["rust"] },
			},
			{
				summary: {
					name: "stratus-spa",
					description:
						"The frontend of an application that aimed to find cost- saving opportunities in the cloud.",
				},
				details: "",
				date: { year: 2020, month: 2 },
				tags: {
					category: ["study"],
					technology: [
						"typescript",
						"react",
						"grpc",
						"protobuf",
						"redux",
						"redux sagas",
					],
					cloud: ["gcp"],
					service: ["cloud storage", "cloud cdn"],
				},
			},
			{
				summary: {
					name: "micro-frontends",
					description: "A short pocket guide on micro frontends.",
				},
				details: "",
				date: { year: 2020, month: 1 },
				tags: { category: ["study"], technology: ["node", "graphql"] },
			},
			{
				summary: {
					name: "sexy-boy",
					description: "An adult website for video streaming.",
				},
				details: "",
				date: { year: 2019, month: 10 },
				tags: { category: ["freelancer"], technology: ["node", "graphql"] },
			},
			{
				summary: {
					name: "pock-graphql-middleware",
					description:
						"A proof of concept to test the efficiency of using GraphQL as a Backend for Frontend(BFF) approach.",
				},
				details: "",
				date: { year: 2019, month: 5 },
				tags: { category: ["study"], technology: ["node", "graphql"] },
			},
			{
				summary: {
					name: "jogo-da-velha-js",
					description:
						"A package containing the script for implementing a Tic - Tac - Toe game.",
				},
				details: "",
				date: { year: 2019, month: 4 },
				tags: { category: ["study"], technology: ["typescript"] },
			},
			{
				summary: {
					name: "jogo-da-velha-api",
					description:
						"An API for playing Tic - Tac - Toe using a package I created, along with WebSockets.",
				},
				details: "",
				date: { year: 2019, month: 4 },
				tags: {
					category: ["study"],
					technology: ["node", "typescript", "websockets"],
				},
			},
			{
				summary: {
					name: "bifrost",
					description:
						"A BFF(Backend for Frontend) used in the self - service kiosks of the company's laboratories",
				},
				details: "",
				date: { year: 2019, month: 3 },
				tags: {
					company: ["dasa"],
					category: ["work"],
					technology: [
						"node",
						"typescript",
						"graphql",
						"apollo",
						"mocha",
						"chai",
						"k8s",
						"docker",
						"websockets",
					],
				},
			},
			{
				summary: {
					name: "apollo-11",
					description:
						"A Progressive Web Application (PWA) used on self-service kiosks in the company's laboratories.",
				},
				details: "",
				date: { year: 2019, month: 2 },
				tags: {
					company: ["dasa"],
					category: ["work"],
					technology: [
						"node",
						"typescript",
						"graphql",
						"k8s",
						"docker",
						"websockets",
					],
				},
			},
			{
				summary: {
					name: "manifest-app-web",
					description:
						"API for a website that I created to manage passengers during a skydiving jump, equipment control, and more.",
				},
				details: "",
				date: { year: 2019, month: 2 },
				tags: { category: ["study"], technology: ["node"] },
			},
			{
				summary: {
					name: "manifest-app-api",
					description:
						"API for a website that I created to manage passengers during a skydiving jump, equipment control, and more.",
				},
				details: "",
				date: { year: 2019, month: 2 },
				tags: { category: ["study"], technology: ["node"] },
			},
			{
				summary: {
					name: "menu-porn-crawler-api",
					description:
						"API for a website to index adult videos from all websites.",
				},
				details: "",
				date: { year: 2019, month: 1 },
				tags: { category: ["study"], technology: ["node"] },
			},
			{
				summary: {
					name: "altimetro-br",
					description:
						"The code for an altimeter that I created to collect data during a parachute jump.",
				},
				details: "",
				date: { year: 2018, month: 12 },
				tags: { category: ["study"], technology: ["c++"] },
			},
			{
				summary: {
					name: "pokeapp",
					description: "An application to consume the Pokemon API",
				},
				details: "",
				date: { year: 2018, month: 9 },
				tags: { category: ["study"], technology: ["typescript", "angular"] },
			},
			{
				summary: {
					name: "queue-code",
					description:
						"A backend that stores the code retrieved from the kiosk when the customer visits a branch.",
				},
				details: "",
				date: { year: 2018, month: 11 },
				tags: {
					company: ["everis", "santander"],
					category: ["work"],
					technology: ["typescript", "node", "express", "jest", "jenkins"],
				},
			},
			{
				summary: {
					name: "serasa-consumidor",
					description:
						"The project for the Serasa Consumidor website where customers can log in and check their credit score.",
				},
				details: "",
				date: { year: 2018, month: 5 },
				tags: {
					company: ["capitani", "serasa"],
					category: ["work"],
					technology: [
						"typescript",
						"angular",
						"protractor",
						"jasmine",
						"karma",
						"sass",
						"jenkins",
						"docker",
						"k8s",
					],
					cloud: ["aws"],
					service: ["cloudfront"],
				},
			},
			{
				summary: {
					name: "lwsite",
					description:
						"A creator of sites built with a design and functionality similar to Wix.",
				},
				details: "",
				date: { year: 2017, month: 10 },
				tags: {
					company: ["locaweb"],
					category: ["work"],
					technology: ["vue", "vuex", "jest", "css", "sass"],
				},
			},
			{
				summary: {
					name: "locastyle",
					description:
						"Locaweb's design system used in Locaweb's front - end applications.",
				},
				details: "",
				date: { year: 2017, month: 11 },
				tags: {
					company: ["locaweb"],
					category: ["work"],
					technology: ["javascript", "css"],
				},
			},
			{
				summary: {
					name: "angular-cli",
					description:
						"Contribution to the documentation, including additional details to enhance understanding.",
				},
				details: "",
				date: { year: 2018, month: 9 },
				tags: {
					category: ["community"],
					technology: ["typescript", "angular"],
				},
			},
			{
				summary: {
					name: "fake-api-web",
					description:
						"An application that provided a way to mock APIs based on contracts, generating fake or random data.",
				},
				details: "",
				date: { year: 2018, month: 6 },
				tags: { category: ["study"], technology: ["javascript"] },
			},
			{
				summary: {
					name: "beer-js-sp",
					description:
						"An event that takes place worldwide that I attempted to organize in Brazil.",
				},
				details: "",
				date: { year: 2018, month: 5 },
				tags: { category: ["community"], technology: ["javascript"] },
			},
			{
				summary: {
					name: "notes",
					description: "A self - created study track that I initiated.",
				},
				details: "",
				date: { year: 2018, month: 5 },
				tags: { category: ["study"], technology: ["javascript"] },
			},
			{
				summary: {
					name: "fake-api",
					description:
						"A backend for Fake - Api, an application that provided a way to mock APIs based on contracts.",
				},
				details: "",
				date: { year: 2018, month: 4 },
				tags: { category: ["study"], technology: ["typescript", "node"] },
			},
			{
				summary: {
					name: "sync-project-extensions",
					description:
						"An extension for VS Code that acts as a manager for the required extensions for a specific project.",
				},
				details: "",
				date: { year: 2018, month: 4 },
				tags: { category: ["study"], technology: ["typescript", "node"] },
			},
			{
				summary: {
					name: "hexo",
					description:
						"Contribution to the Hexo.JS website, including my SEO - optimized template.",
				},
				details: "",
				date: { year: 2018, month: 1 },
				tags: { category: ["community"], technology: ["node", "html", "css"] },
			},
			{
				summary: {
					name: "dev-dark-theme",
					description:
						"A dark - themed template for the Hexo blog creation tool.",
				},
				details: "",
				date: { year: 2017, month: 12 },
				tags: { category: ["study"], technology: ["node", "html"] },
			},
			{
				summary: {
					name: "CLOUDClass",
					description:
						"A system that checked the synchronization status of the ERP data with the backup server.",
				},
				details: "",
				date: { year: 2017, month: 2 },
				tags: {
					company: ["softclass"],
					category: ["work"],
					technology: ["c#"],
				},
			},
			{
				summary: {
					name: "PDV",
					description:
						"A web application that was used as a point of sale for the ERPClass system.",
				},
				details: "",
				date: { year: 2017, month: 10 },
				tags: {
					company: ["softclass"],
					category: ["work"],
					technology: ["angular", "protractor", "jasmine", "karma", "sass"],
				},
			},
			{
				summary: {
					name: "PDVApi",
					description:
						"An API for a web application that was used as a point of sale for the ERPClass system.",
				},
				details: "",
				date: { year: 2017, month: 8 },
				tags: {
					company: ["softclass"],
					category: ["work"],
					technology: ["c#", "firebird", "entity"],
				},
			},
			{
				summary: {
					name: "meappisa-api",
					description:
						"A backend for the MeAppisa app to notify when your projects need to update their dependencies.",
				},
				details: "",
				date: { year: 2017, month: 8 },
				tags: { category: ["study"], technology: ["node"] },
			},
			{
				summary: {
					name: "meappisa-app",
					description:
						"An application to notify when a project needs to update its dependencies.",
				},
				details: "",
				date: { year: 2017, month: 7 },
				tags: {
					category: ["study"],
					technology: ["typescript", "ionic", "html", "css"],
				},
			},
			{
				summary: {
					name: "dispute-click-frontend",
					description:
						"A web application frontend for discount coupon competitions.",
				},
				details: "",
				date: { year: 2017, month: 8 },
				tags: {
					company: ["softclass"],
					category: ["work"],
					technology: ["angular", "sass"],
				},
			},
			{
				summary: {
					name: "dispute-click-backend",
					description:
						"A web application backend for discount coupon competitions.",
				},
				details: "",
				date: { year: 2017, month: 4 },
				tags: {
					company: ["softclass"],
					category: ["work"],
					technology: ["node", "loopback", "postgress"],
				},
			},
			{
				summary: {
					name: "ERPStatus Frontend",
					description:
						"A web application that displayed the synchronization status of the data between the ERP and the servers, as well as the backup lifecycle.",
				},
				details: "",
				date: { year: 2017, month: 4 },
				tags: {
					company: ["softclass"],
					category: ["work"],
					technology: ["angularjs", "sass", "grunt"],
				},
			},
			{
				summary: {
					name: "ERPStatus Api",
					description:
						"An API that stored the synchronization status of the data between the ERP and the servers, as well as the backup lifecycle.",
				},
				details: "",
				date: { year: 2017, month: 4 },
				tags: {
					company: ["softclass"],
					category: ["work"],
					technology: ["c#"],
				},
			},
			{
				summary: {
					name: "ERPStatus Client",
					description:
						"A client monitored on the machine the synchronization status of the data between the ERP and the servers, as well as the backup lifecycle.",
				},
				details: "",
				date: { year: 2017, month: 4 },
				tags: {
					company: ["softclass"],
					category: ["work"],
					technology: ["delphi"],
				},
			},
			{
				summary: {
					name: "ERPClass",
					description: "A ERP system managed inventory and issued invoices.",
				},
				details: "",
				date: { year: 2017, month: 2 },
				tags: {
					company: ["softclass"],
					category: ["work"],
					technology: ["firebird", "delphi"],
				},
			},
			{
				summary: {
					name: "gym-door",
					description:
						"An application that I created as a freelancer to control access to a gym in my neighborhood.It printed a card on a specific printer and released the turnstile or not, via barcode on the printed card.",
				},
				details: "",
				date: { year: 2016, month: 10 },
				tags: { category: ["study"], technology: ["c#", "mysql"] },
			},
			{
				summary: {
					name: "encryptor",
					description:
						"Code of an asymmetric cryptography that I created for university.",
				},
				details: "",
				date: { year: 2016, month: 10 },
				tags: { category: ["study"], technology: ["c#"] },
			},
			{
				summary: {
					name: "easy travel",
					description:
						"My first major project was my college final project, in which I developed an application to plan a trip.",
				},
				details: "",
				date: { year: 2015, month: 10 },
				tags: { category: ["study"], technology: ["c#", "mysql"] },
			},
		],
		jobList: [
			{
				company: "Ifood",
				roles: new Map([["Software engineer", [[2025, 2]]]]),
				details: `I've contributed to three major initiatives within the
company. Restaurant Capacity Management designed and maintained forecasting systems to
optimize restaurant throughput and delivery balancing
during peak hours. Built a Python pipeline using
MLForecast + LightGBM to predict utilization gaps from
Databricks order data. Delivered a NestJS + GraphQL
backend and a React micro frontend integrated into
our operations portal for real-time capacity
visualization and adjustments.
Shopping Picker enhanced the in-store picking app used by
supermarket operators to improve order assembly
efficiency. Developed a hardware light notifier with
Raspberry Pi Pico (Python) and integrated sonore alerts
into our NextJS web app. Built event-driven backend
microservices with Node.js, Lambda, and SQS to
ensure low-latency product sync across stores.
iFood Hackathon - Smart Menu Generator I Led a team that created an AI-driven tool to digitize
restaurant menus. Used computer vision to read
printed menus, LLMs to adapt descriptions to iFood’s
format, and text-to-image models to auto-generate
dish photos, simplifying onboarding for small
merchants.`,
				logo: ["/images/companies/ifood", "gif", "image/gif"],
			},
			{
				company: "Arena",
				roles: new Map([
					[
						"Software engineer",
						[
							[2023, 3],
							[2025, 2],
						],
					],
				]),
				details: `Here, I’m building a product focused on user
engagement, which includes plug-and-play solutions
like chat, blog, and a management dashboard. I have
the opportunity to work across different roles
Frontend, Backend, and DevOps. The product also
includes AI-powered features, such as Automated
content generation for blog posts and social media,
Text completions and enhancements to help users
draft articles faster, Chatbots and conversational AI to
improve customer support, Recommendation systems
to increase personalization and engagement.
To strengthen my background in this field, I started a
Bachelor’s in Data Science.
The tech stack to Infrastructure AWS with Terraform
for provisioning and GitHub Actions for CI/CD
pipelines. For Frontend React, Next.js with TypeScript,
sometimes Preact with Vite, and libraries such as React
Query. For Backend Serverless architecture with
Node.js + TypeScript and Databases primarily
document-based, complemented by Postgres for
relational needs. We also had some integrations with
OpenAI api like Text generation, Moderation, Image
generation.`,
				logo: ["/images/companies/arena", "gif", "image/gif"],
			},
			{
				company: "Loft",
				roles: new Map([
					[
						"Software engineer",
						[
							[2022, 4],
							[2023, 3],
						],
					],
				]),
				details: `In this role, I started by splitting a monolithic frontend
application that was a large Next.js project with
TypeScript running on ECS into smaller, independent
applications following a microfrontend architecture.
We deployed these microfrontends under the same
domain using CloudFront, ensuring a seamless user
experience. To manage them effectively, we adopted
Rush to build a monorepo, enabling us to coordinate
all the applications and share common packages. I also
introduced Cypress to implement end-to-end testing,
improving overall quality and reliability across the
microfrontends.
After this initiative, I transitioned to the Platform team,
where I was responsible for building solutions that
supported multiple product teams. My work included
managing cloud resources such as ECS, S3, CloudFront,
and Route53, and enhancing CI/CD pipelines with
better deployment and rollback strategies. For this
project, I used AWS with Infrastructure as Code (IaC)
using Pulumi and set up the pipeline using GitHub
Actions.`,
				logo: ["/images/companies/loft", "gif", "image/gif"],
			},
			{
				company: "Vitta",
				roles: new Map([
					[
						"Back end developer",
						[
							[2021, 2],
							[2022, 4],
						],
					],
				]),
				details: "",
				logo: ["/images/companies/vitta", "gif", "image/gif"],
			},
			{
				company: "Infracommerce",
				roles: new Map([
					[
						"DevOps engineer",
						[
							[2021, 11],
							[2022, 2],
						],
					],
				]),
				details: "",
				logo: ["/images/companies/infracommerce", "gif", "image/gif"],
			},
			{
				company: "NEOJETS",
				roles: new Map([
					[
						"Software engineer",
						[
							[2021, 6],
							[2021, 10],
						],
					],
				]),
				details: "",
				logo: ["/images/companies/neojets", "gif", "image/gif"],
			},
			{
				company: "B2W Digital",
				roles: new Map([
					[
						"Software engineer",
						[
							[2021, 5],
							[2021, 9],
						],
					],
				]),
				details: "",
				logo: ["/images/companies/b2w", "gif", "image/gif"],
			},
			{
				company: "Groove Tech",
				roles: new Map([
					[
						"Chapter leader",
						[
							[2021, 2],
							[2022, 7],
						],
					],
					[
						"Technical leader",
						[
							[2020, 5],
							[2021, 2],
						],
					],
				]),
				details: `As a technical lead in this role, I had to address my
main gaps, which gave me the opportunity to grow as a
DevOps professional. This included working directly
with major cloud providers such as AWS, GCP, and
Azure, where I utilized resources like Storage,
Lambdas, ECS, API Gateways, and Kubernetes as a
Service. Much of this was done as code (IaC) using
Terraform or CloudFormation. I worked on various
projects for different clients like Stone, Americanas
(B2W), Infracommerce, and Neojets, addressing the
key needs of these projects with stacks such as React
(and its ecosystem like Redux, Sagas, Styled
Components, RTL, etc.), Cypress, TypeScript, and
Node.js with different frameworks like Express, Next.js,
and Nest.js.`,
				logo: ["/images/companies/groove", "gif", "image/gif"],
			},
			{
				company: "Dasa",
				roles: new Map([
					[
						"Technical leader",
						[
							[2020, 5],
							[2021, 2],
						],
					],
					[
						"Software engineer",
						[
							[2019, 11],
							[2020, 5],
						],
					],
					[
						"Front end developer",
						[
							[2019, 2],
							[2019, 11],
						],
					],
				]),
				details: `I had the opportunity to recruit people to form a
Frontend team, gaining the leadership of my team,
helping them with several points beyond technology.
Our team was responsible for contributing to the
replacement of a unit service monolith. Our strategy
was to use architecture of Micro frontends with VueJs,
POSTCss tests in JEST and to orchestrate the micro
services a BFF in NodeJS with GraphQL and Typescript.
Using GCP with K8s with monitoring using the Elastic
solution kit. After a few months the team was very
mature, where I had the challenge to join another team
with the position of Tech Lead.`,
				logo: ["/images/companies/dasa", "gif", "image/gif"],
			},

			{
				company: "Santander",
				roles: new Map([
					[
						"Front-end developer",
						[
							[2018, 10],
							[2019, 3],
						],
					],
				]),
				details: `I worked in a team responsible for the system used by
account managers. This system was a monolith built
with Java and JSF. My role was to help split it into
Frontend and Backend. The new Frontend was built
using Angular X, SASS, tests in Jasmine, Karma and
runned on Kubernetes so I was responsible to create
the Docker images. For the pipeline we used Jenkins
and I was responsible to create the . This Frontend
connected with a RESTFul API. Although I didn't work
on Java-based Backend for this project.
However I did on another Backend built in NodeJS
responsible for communicating with the totems that
control the queues of agencies. For this service we
used Express, WebSockets and in the tests Mocha, Chai
and Sinon.`,
				logo: ["/images/companies/santander", "gif", "image/gif"],
			},
			{
				company: "Everis",
				roles: new Map([
					[
						"Front-end developer",
						[
							[2018, 10],
							[2019, 3],
						],
					],
				]),
				details: "",
				logo: ["/images/companies/everis", "gif", "image/gif"],
			},

			{
				company: "Serasa",
				roles: new Map([
					[
						"Web developer front end",
						[
							[2018, 5],
							[2018, 10],
						],
					],
				]),
				details: `I contributed to the development and enhancement of
the credit analysis platform, with tools such as the
Serasa Score. I built and maintained high-performance
web interfaces using Node.js, Angular (X), TypeScript,
SASS, and using the best UX/UI practices through a
company-wide Design System. I implemented
automated testing with Karma, Jasmine, and Protractor
to ensure application quality, reliability, and
maintainability. I also supported DevOps pipelines and
infrastructure by leveraging Bitbucket for source
control, Jenkins for CI/CD orchestration, and Docker
(along with container practices) to streamline builds,
deploys and environments.`,
				logo: ["/images/companies/serasa", "gif", "image/gif"],
			},
			{
				company: "Capitani",
				roles: new Map([
					[
						"Web developer front end",
						[
							[2018, 5],
							[2018, 10],
						],
					],
				]),
				details: "",
				logo: ["/images/companies/capitani", "gif", "image/gif"],
			},
			{
				company: "Locaweb",
				roles: new Map([
					[
						"Frontend developer",
						[
							[2017, 10],
							[2018, 5],
						],
					],
				]),
				details: "",
				logo: ["/images/companies/locaweb", "gif", "image/gif"],
			},
			{
				company: "Softclass",
				roles: new Map([
					[
						"Software developer",
						[
							[2016, 7],
							[2017, 10],
						],
					],
				]),
				details: `I worked with frontend and backend with NodeJS and
Typescript, at many products and subproducts web,
among them worth mentioning are an ecommerce
initially built as a monolith with ASP, postgres, Jquery,
using MVC and the MercadoPago API. This project soon
it was splitted into frontend with AngularJS with
Bootstrap and backend with NodeJS and Express,
because of the demand a new product a BI (business
intelligence) with differents charts, and reports, using
D3.js, we used Gulp to automate some tasks and to
build styles use SASS. I also worked I worked leading a
project of a point of sales, using Angular X and to
backend we using Firebase solutions, Cloud Functions,
Firestore, the Tests we use the Built-In of the Angular
Karma, Jasmine and Protractor with Selenium. In this
job I give the initiative to create a system to helpdesk
of us clients build Angular 2 ~ 4 with NodeJS and
Loopback. We use the Bitbucket, CircleCI to CI/CD. I
don't create the site company but, I worked in SEO, on
your positioning.`,
				logo: ["/images/companies/softclass", "gif", "image/gif"],
			},
		],
		academicList: [
			{
				summary: {
					school: "Estácio",
					course: "Data science",
				},
				start: {
					year: 2026,
					month: 2,
				},
				end: "In progress",
			},
			{
				summary: {
					school: "Ananhaguera",
					course: "Data science",
				},
				start: {
					year: 2024,
					month: 2,
				},
				end: "Shifted to another institution",
			},
			{
				summary: {
					school: "Metodista",
					course: "Analisys and development of systems",
				},
				start: {
					year: 2021,
					month: 2,
				},
				end: "Unfinished",
			},
			{
				summary: {
					school: "Udacity",
					course: "Nanodegree React",
				},
				start: {
					year: 2018,
					month: 5,
				},
				end: {
					year: 2018,
					month: 12,
				},
			},
			{
				summary: {
					school: "ETEC",
					course: "Visual communication",
				},
				start: {
					year: 2015,
					month: 1,
				},
				end: {
					year: 2017,
					month: 12,
				},
			},
			{
				summary: {
					school: "ETEC",
					course: "Software development",
				},
				start: {
					year: 2014,
					month: 1,
				},
				end: {
					year: 2016,
					month: 12,
				},
			},
			{
				summary: {
					school: "All net",
					course: "English",
				},
				start: {
					year: 2009,
					month: 1,
				},
				end: {
					year: 2012,
					month: 12,
				},
			},
			{
				summary: {
					school: "All net",
					course: "Hardware maintenance",
				},
				start: {
					year: 2009,
					month: 1,
				},
				end: {
					year: 2012,
					month: 12,
				},
			},
		],
	},
};
