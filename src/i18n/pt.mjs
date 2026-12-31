const styles = await (import("../../dist/styles.js").then((m) => m.default));
import { readFileSync } from "node:fs";
import common from "./common.mjs";
import util from "./util.mjs";

const rules = readFileSync(new URL("../../dist/styles.css", import.meta.url), "utf-8");

const description =
	"Marcos Gonçalves ou codermarcos é um engenheiro software que ama desafios e resolver problemas, aqui tem pouco de sua carreira.";

const monthsOfYear = [
	"Jan",
	"Fev",
	"Mar",
	"Abr",
	"Mai",
	"Jun",
	"Jul",
	"Ago",
	"Set",
	"Out",
	"Nov",
	"Dez",
];

const durations = {
	days: "dias",
	years: "anos",
	months: "meses",
};

const { nick, address, contacts_raw } = common;

export default {
	util,
	styles,
	description,
	rules,
	meta: {
		ogLocale: "pt_BR",
		ogTitle: "codermarcos - Experiences of Marcos Gonçalves De Carvalho",
		keywords:
			"codermarcos, Marcos Gonçalves De Carvalho, Frontend, Backend, Devops, Programmer, Developer, Engineer",
	},
	args: {
		...common,
		...durations,
		title: "codermarcos - Experiências de Marcos Gonçalves De Carvalho",
		job: "Engenheiro de software",
		language: "pt-BR",
		from: "De",
		to: "Até",
		seeRecent: "ver recentes",
		seePrevious: "ver anteriores",
		articlesAndPosts: "Artigos e postagens",
		projects: "Projetos",
		academic: "Formação academica",
		experiences: "Experiências profissionais",
		photoAlt: "Foto de Marcos Gonçalves (codermarcos)",
		aboutMe:
			"Sou um <strong>engenheiro de software</strong> apaixonado por tecnologia, sempre em busca de novos conhecimentos e desafios. \
			Com ampla experiência em desenvolvimento de software, aprender e compartilhar conhecimentos. Minhas maiores motivações são: \
			🔀 Troca de experiências valorizo a colaboração e o compartilhamento de conhecimentos com colegas e profissionais da área. \
			❤️ Paixão pela tecnologia motivado pela inovação e pelo impacto positivo que a tecnologia pode trazer às pessoas e às organizações. \
			🔗 Conexões profissionais busco criar relações duradouras e significativas que transcendam o ambiente de trabalho. \
			Minhas principais áreas de interesse e competências são <strong>Cloud Computing</strong>: Especializado em <strong>AWS</strong>, com experiência em ferramentas de <strong>Infrastructure as Code (IaC)</strong> como <strong>Terraform, Pulumi, AWS CloudFormation</strong> e <strong>AWS CDK</strong>. \
			<strong>Backend Development</strong>: Profundo conhecimento em <strong>Node.js</strong>, com experiência em <strong>Python</strong> e uma forte paixão por <strong>Rust</strong>. \
			<strong>Frontend Development</strong>: Experiência com frameworks e bibliotecas como <strong>React, Preact, Angular, AngularJS</strong> e <strong>Vue</strong>. \
			Estou sempre em busca de oportunidades para aprender, crescer e contribuir para projetos inovadores e equipes dinâmicas.",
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
			whatsapp: {
				text: contacts_raw.phone,
				href: `https://api.whatsapp.com/send?phone=${contacts_raw.phone.replace(/[^0-9]+/g, "")}`,
			},
			maps: {
				text: `${address.city} - ${address.state}`,
				href: address.url,
			},
		},
		skillZone: "Áreas de conhecimento",
		skillZoneDescription:
			"Minhas zonas de conhecimento divididas em um gráfico de pizza 4/8 para Frontend, 1/8 para Devops e 3/8 para Backend",
		currently: "Atualmente",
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
						"Aplicação web usado pelos separadores que atuavam no mercado separando os pedidos.",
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
						"Pequena contribuição no worker que aplicava a redução de capacidade e salvava um histórico.",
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
						"Contribuição na heuristica que reduzia a capacidade usando métricas de SLA e NSU.",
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
						"Contribuição na heuristica que definia a capacidade máxima usando dados históricos.",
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
						"Contribuição em multiplos microfrontends e bffs que compõem o backoffice do ifood. Usado por colaboradores do Ifood para gerenciar operações internas.",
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
						"Contribuição em multiplos microfrontends que compõem o portal de parceiros do ifood. Usado por restaurantes e mercados para gerenciar seus pedidos, cardápios e outras funcionalidades.",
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
						"Contribuição na automação de scripts para ingestão da documentação das bibliotecas do ifood. Utilizado pela busca de LLMs.",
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
					description:
						"Biblioteca de componentes usada em diversos produtos do ifood.",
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
						"Pequena contribuição para biblioteca que é usada pelo webpack para dar suporte a nova versão do swc.",
				},
				details: "",
				date: { year: 2024, month: 4 },
				tags: { category: ["community"], technology: ["javascript"] },
			},
			{
				summary: {
					name: "node-pg-migrate",
					description:
						"Pequena contribuição para biblioteca do node que é usada para fazer migrações de banco de dados.",
				},
				details: "",
				date: { year: 2024, month: 4 },
				tags: { category: ["community"], technology: ["javascript"] },
			},
			{
				summary: {
					name: "git-ai",
					description:
						"Um pacote que estou criando para gerar mensagens de commit e pull requests baseado em diff e tarefas do jira.",
				},
				details: "",
				date: { year: 2024, month: 3 },
				tags: { category: ["community"], technology: ["rust"] },
			},
			{
				summary: {
					name: "rust-key-logger",
					description:
						"Um projeto para estudar as apis de baixo nivel de cada sistema operacional.",
				},
				details: "",
				date: { year: 2024, month: 2 },
				tags: { category: ["study"], technology: ["rust"] },
			},
			{
				summary: {
					name: "arena-commerce-ai",
					description:
						"Um chat que usa a API da open AI para responder perguntas relacionadas aos produtos da pagina.",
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
						"Migração de um dashboard para criação de blogs e chats de uma versão legada do react para Next.JS.",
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
					description: "Aplicação para armazenar foto de modelos.",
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
						"Aplicação backend serveless de baixo custo para armazenar foto de modelos com upload diretamente do navegador.",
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
						"Um BFF para o App do vendedor que consumia a API do Salesforce.",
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
						"Um App usando React Native feito para os vendedores que atuavam vendendo seguros nas ruas.",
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
						"Aplicativo progressivo (PWA) usado pela cocierge nos laboratórios da empresa.",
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
						"Automação feita em cypress usando BDD com geração de relátórios automatizada.",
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
						"BFF (Backend for frontend) usado nos call centers da empresa verificando informações de exames, preços e convênios.",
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
						"Aplicação web usada por operadores da empresa que atuam no call center verificando informações de exames, preços e convênios.",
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
						"Implementação de um ArgoCD multicluster usando terraform com Helm.",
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
						"Atuação na integração do Datadog com o Jellyfish para métricas de Failure Rate e MTTR.",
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
						"Monorepo que contem boa parte dos frontends na empresa e ferramentas para auxiliar no desenvolvimento.",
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
						"Implementacao de workflows reutilizaveis no Github actions para serem usados por toda empresa.",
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
						"Um site conceitual que criei para uma empresa que fundei junto ao meu socio.",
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
					description: "Projeto desta pagina usando pug typescript css-in-js.",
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
						"Um pacote que criei de mascara para input do tipo moeda",
				},
				details: "",
				date: { year: 2017, month: 9 },
				tags: { category: ["study"], technology: ["rust", "html"] },
			},
			{
				summary: {
					name: "jornada-engenheiro-de-software",
					description: "Uma trilha de estudos para meus mentorados.",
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
					description: "Um parser de HTML que fiz para estudar rust.",
				},
				details: "",
				date: { year: 2020, month: 10 },
				tags: { category: ["study"], technology: ["rust", "html"] },
			},
			{
				summary: {
					name: "vue-cli",
					description:
						"Uma pequena contribuição para a documentção sobre como usar o vue-js com http-server.",
				},
				details: "",
				date: { year: 2020, month: 10 },
				tags: { category: ["community"], technology: ["node", "vue"] },
			},
			{
				summary: {
					name: "react-typescript",
					description:
						"Um projeto com React para usar como template de setup para outros projetos.",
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
						"Meu segundo projeto em rust implementando um editor de markdown usando uma api websockets.",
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
						"Meu primeiro projeto usando rust implementando alguns algoritimos de ordenação.",
				},
				details: "",
				date: { year: 2020, month: 7 },
				tags: { category: ["study"], technology: ["rust"] },
			},
			{
				summary: {
					name: "stratus-spa",
					description:
						"Frontend de uma aplicação que tinha como objetivo encontrar oportunidades de economia na nuvem.",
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
					description: "Pequena pock sobre micro frontends.",
				},
				details: "",
				date: { year: 2020, month: 1 },
				tags: { category: ["study"], technology: ["node", "graphql"] },
			},
			{
				summary: {
					name: "sexy-boy",
					description: "Um site adulto para streamming de video.",
				},
				details: "",
				date: { year: 2019, month: 10 },
				tags: { category: ["freelancer"], technology: ["node", "graphql"] },
			},
			{
				summary: {
					name: "pock-graphql-middleware",
					description:
						"Uma prova de conceito para testar o quanto eficiente seria usar GraphQL como BFF.",
				},
				details: "",
				date: { year: 2019, month: 5 },
				tags: { category: ["study"], technology: ["node", "graphql"] },
			},
			{
				summary: {
					name: "jogo-da-velha-js",
					description:
						"Um pacote com o script para impletação de um jogo da velha.",
				},
				details: "",
				date: { year: 2019, month: 4 },
				tags: { category: ["study"], technology: ["typescript"] },
			},
			{
				summary: {
					name: "jogo-da-velha-api",
					description:
						"Uma api para jogar jogo da velha usando um pacote que criei, junto com web sockets.",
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
						"BFF (Backend for frontend) usado nos totens de auto atendimento dos laboratórios da empresa.",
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
						"Aplicativo progressivo (PWA) usado nos totens de auto atendimento nos laboratórios da empresa.",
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
						"Site que criei para controlar passageiros em um avião durante o salto, controle de equipamentos etc..",
				},
				details: "",
				date: { year: 2019, month: 2 },
				tags: { category: ["study"], technology: ["node"] },
			},
			{
				summary: {
					name: "manifest-app-api",
					description:
						"Api para um site que criei para controlar passageiros em um avião durante o salto, controle de equipamentos etc..",
				},
				details: "",
				date: { year: 2019, month: 2 },
				tags: { category: ["study"], technology: ["node"] },
			},
			{
				summary: {
					name: "menu-porn-crawler-api",
					description:
						"Api para um site para indexar videos adultos de todos os sites.",
				},
				details: "",
				date: { year: 2019, month: 1 },
				tags: { category: ["study"], technology: ["node"] },
			},
			{
				summary: {
					name: "altimetro-br",
					description:
						"Código de um altimetro que criei para coletar dados durante um salto de paraquedas.",
				},
				details: "",
				date: { year: 2018, month: 12 },
				tags: { category: ["study"], technology: ["c++"] },
			},
			{
				summary: {
					name: "pokeapp",
					description: "Aplicação para consumir API do pokemon",
				},
				details: "",
				date: { year: 2018, month: 9 },
				tags: { category: ["study"], technology: ["typescript", "angular"] },
			},
			{
				summary: {
					name: "queue-code",
					description:
						"Backend que armazenava o código que é retirado no toten quando o cliente vai até uma agência.",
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
						"Projeto do site do serasa consumidor onde o cliente consegue entrar e verificar seu score.",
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
					description: "Criador de hot sites feito muito similar com o wix.",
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
						"Design system da locaweb usado nos frontends da locaweb.",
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
						"Contribuição para documentação incluindo alguns detalhes para facilitar o entendimento.",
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
						"Aplicação que disponibilizava uma forma de mockar APIs baseado em contratos, gerando dados fakes ou randomicos.",
				},
				details: "",
				date: { year: 2018, month: 6 },
				tags: { category: ["study"], technology: ["javascript"] },
			},
			{
				summary: {
					name: "beer-js-sp",
					description:
						"Um evento que acontece pelo mundo que tentei organizar aqui no brasil.",
				},
				details: "",
				date: { year: 2018, month: 5 },
				tags: { category: ["community"], technology: ["javascript"] },
			},
			{
				summary: {
					name: "notes",
					description:
						"Uma trilha de estudos que iniciei criado por mim mesmo.",
				},
				details: "",
				date: { year: 2018, month: 5 },
				tags: { category: ["study"], technology: ["javascript"] },
			},
			{
				summary: {
					name: "fake-api",
					description:
						"Backend para Fake-Api aplicação que disponibilizava uma forma de mockar APIs baseado em contratos.",
				},
				details: "",
				date: { year: 2018, month: 4 },
				tags: { category: ["study"], technology: ["typescript", "node"] },
			},
			{
				summary: {
					name: "sync-project-extensions",
					description:
						"Extensão para o vscode que seria como um gerenciador extensões necessarias para determinado projeto.",
				},
				details: "",
				date: { year: 2018, month: 4 },
				tags: { category: ["study"], technology: ["typescript", "node"] },
			},
			{
				summary: {
					name: "hexo",
					description:
						"Contribuição para o site do Hexo.JS incluindo meu template otimizado para SEO.",
				},
				details: "",
				date: { year: 2018, month: 1 },
				tags: { category: ["community"], technology: ["node", "html", "css"] },
			},
			{
				summary: {
					name: "dev-dark-theme",
					description:
						"Um template tema escuro para ferramenta de criação de blog hexo.",
				},
				details: "",
				date: { year: 2017, month: 12 },
				tags: { category: ["study"], technology: ["node", "html"] },
			},
			{
				summary: {
					name: "CLOUDClass",
					description:
						"Um sistema verificava o status de sincronização do dados do ERP com o servidor de Backup.",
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
					name: "PDV ",
					description:
						"Um aplicação web que atuava como ponto de vendas do sistema ERPClass.",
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
						"Uma Api para uma aplicação web que atuava como ponto de vendas do sistema ERPClass.",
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
						"Backend para o MeAppisa App para notificar quando seus projetos precisem atualizar as dependencias.",
				},
				details: "",
				date: { year: 2017, month: 8 },
				tags: { category: ["study"], technology: ["node"] },
			},
			{
				summary: {
					name: "meappisa-app",
					description:
						"Aplicativo para notificar quando um projeto precisa-se atualizar as dependencias.",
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
						"Frontend de aplicação web para disputa de cupons de desconto.",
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
						"Backend de aplicação web para disputa de cupons de desconto.",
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
						"Aplicação web que exibia o status de sincronização dos dados do ERP com os servidores e o ciclo de vida dos Backups.",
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
						"Api que salvava o status de sincronização dos dados do ERP com os servidores e o ciclo de vida dos Backups.",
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
						"Um client que monitorava na maquina o status de sincronização dos dados do ERP com os servidore e o ciclo de vida dos Backup.",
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
					description: "Um sistema ERP controlava estoque e emitia nota.",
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
					description: "Uma aplicação para controlar entrada na academia.",
				},
				details: "",
				date: { year: 2016, month: 10 },
				tags: { category: ["study"], technology: ["c#", "mysql"] },
			},
			{
				summary: {
					name: "encryptor",
					description:
						"Uma implementação de uma criptorafia assimetrica que criei.",
				},
				details: "",
				date: { year: 2016, month: 10 },
				tags: { category: ["study"], technology: ["c#"] },
			},
			{
				summary: {
					name: "easy travel",
					description:
						"Meu primeiro grande projeto foi um TCC para facilitar uma viagem.",
				},
				details: "",
				date: { year: 2015, month: 10 },
				tags: { category: ["study"], technology: ["c#", "mysql"] },
			},
		].sort((a, b) => {
			const dateA = new Date(0);
			dateA.setFullYear(a.date.year);
			dateA.setMonth(a.date.month);

			const dateB = new Date(0);
			dateB.setFullYear(b.date.year);
			dateB.setMonth(b.date.month);

			if (dateA.getTime() < dateB.getTime()) return 1;
			if (dateA.getTime() > dateB.getTime()) return -1;

			return 0;
		}),
		jobList: [
			{
				company: "Ifood",
				roles: new Map([["Engenheiro de software", [[2025, 2]]]]),
				details: `Contribuí com três grandes iniciativas na empresa.
Restaurant Capacity Management: projetei e mantive sistemas de previsão
para otimizar a vazão dos restaurantes e o equilíbrio das entregas
nos horários de pico. Construí um pipeline em Python com
MLForecast + LightGBM para prever lacunas de utilização a partir dos
dados de pedidos no Databricks. Entreguei um backend em NestJS + GraphQL
e um micro frontend em React integrado ao nosso portal de operações
para visualizar e ajustar a capacidade em tempo real.
Shopping Picker: melhorei o aplicativo de separação de pedidos usado
pelos operadores de supermercado, para tornar a montagem dos pedidos
mais eficiente. Desenvolvi um notificador luminoso com
Raspberry Pi Pico (Python) e integrei alertas sonoros ao nosso
aplicativo web em Next.js. Construí microsserviços de backend orientados
a eventos com Node.js, Lambda e SQS para garantir a sincronização de
produtos entre as lojas com baixa latência.
Hackathon do iFood - Smart Menu Generator: liderei um time que criou uma
ferramenta com IA para digitalizar cardápios de restaurantes. Usamos visão
computacional para ler cardápios impressos, LLMs para adaptar as descrições
ao formato do iFood e modelos de texto para imagem para gerar
automaticamente as fotos dos pratos, simplificando a entrada de pequenos
comerciantes.`,
				logo: ["/images/companies/ifood", "gif", "image/gif"],
			},
			{
				company: "Arena",
				roles: new Map([
					[
						"Engenheiro de software",
						[
							[2023, 3],
							[2025, 2],
						],
					],
				]),
				details: `Aqui, estou construindo um produto focado em engajamento de
usuários, que inclui soluções plug-and-play como chat, blog e um painel de
gestão. Tenho a oportunidade de atuar em diferentes papéis: Frontend,
Backend e DevOps. O produto também inclui funcionalidades com IA, como
geração automática de conteúdo para posts de blog e redes sociais,
sugestões e melhorias de texto para ajudar os usuários a escrever artigos
mais rápido, chatbots e IA conversacional para melhorar o suporte ao
cliente e sistemas de recomendação para aumentar a personalização e o
engajamento.
Para fortalecer minha base nessa área, comecei um bacharelado em
Ciência de Dados.
A stack de infraestrutura é AWS com Terraform para o provisionamento e
GitHub Actions para os pipelines de CI/CD. No Frontend, React e Next.js com
TypeScript, às vezes Preact com Vite, e bibliotecas como React Query. No
Backend, arquitetura serverless com Node.js + TypeScript e bancos de dados
principalmente orientados a documentos, complementados por Postgres para as
necessidades relacionais. Também tivemos algumas integrações com a API da
OpenAI, como geração de texto, moderação e geração de imagens.`,
				logo: ["/images/companies/arena", "gif", "image/gif"],
			},
			{
				company: "Loft",
				roles: new Map([
					[
						"Engenheiro de software",
						[
							[2022, 4],
							[2023, 3],
						],
					],
				]),
				details: `Nesta função, comecei dividindo uma aplicação frontend
monolítica, um grande projeto Next.js com TypeScript rodando no ECS, em
aplicações menores e independentes, seguindo uma arquitetura de
microfrontends. Publicamos esses microfrontends sob o mesmo domínio usando
o CloudFront, garantindo uma experiência contínua para o usuário. Para
gerenciá-los de forma eficaz, adotamos o Rush para construir um monorepo,
o que nos permitiu coordenar todas as aplicações e compartilhar pacotes em
comum. Também introduzi o Cypress para implementar testes de ponta a ponta,
melhorando a qualidade e a confiabilidade dos microfrontends.
Depois dessa iniciativa, passei para o time de Plataforma, onde fui
responsável por construir soluções que davam suporte a vários times de
produto. Meu trabalho incluía gerenciar recursos de nuvem como ECS, S3,
CloudFront e Route53, e aprimorar os pipelines de CI/CD com melhores
estratégias de deploy e rollback. Neste projeto, usei AWS com
infraestrutura como código (IaC) com Pulumi e montei o pipeline com
GitHub Actions.`,
				logo: ["/images/companies/loft", "gif", "image/gif"],
			},
			{
				company: "Vitta",
				roles: new Map([
					[
						"Desenvolvedor de back end",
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
						"Engenheiro DevOps",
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
						"Engenheiro de software",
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
						"Engenheiro de software",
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
						"Lider de capitulo",
						[
							[2021, 2],
							[2022, 7],
						],
					],
					[
						"Lider técnico",
						[
							[2020, 5],
							[2021, 2],
						],
					],
				]),
				details: `Como líder técnico nesta função, precisei trabalhar minhas
principais lacunas, o que me deu a oportunidade de crescer como
profissional de DevOps. Isso incluiu trabalhar diretamente com os
principais provedores de nuvem, como AWS, GCP e Azure, onde utilizei
recursos como Storage, Lambdas, ECS, API Gateways e Kubernetes como
serviço. Grande parte disso foi feita como código (IaC), usando Terraform
ou CloudFormation. Trabalhei em vários projetos para diferentes clientes,
como Stone, Americanas (B2W), Infracommerce e Neojets, atendendo às
principais necessidades desses projetos com stacks como React (e seu
ecossistema, como Redux, Sagas, Styled Components, RTL etc.), Cypress,
TypeScript e Node.js com diferentes frameworks, como Express, Next.js e
Nest.js.`,
				logo: ["/images/companies/groove", "gif", "image/gif"],
			},
			{
				company: "Dasa",
				roles: new Map([
					[
						"Lider técnico",
						[
							[2020, 5],
							[2021, 2],
						],
					],
					[
						"Engenheiro de software",
						[
							[2019, 11],
							[2020, 5],
						],
					],
					[
						"Desenvolvedor front end",
						[
							[2019, 2],
							[2019, 11],
						],
					],
				]),
				details: `Tive a oportunidade de recrutar pessoas para formar um time
de Frontend, assumindo a liderança do meu time e ajudando as pessoas em
vários pontos além da tecnologia. Nosso time era responsável por contribuir
com a substituição de um monólito de atendimento das unidades. Nossa
estratégia foi usar uma arquitetura de micro frontends com Vue.js, PostCSS
e testes em Jest e, para orquestrar os microsserviços, um BFF em Node.js
com GraphQL e TypeScript. Usávamos GCP com K8s e monitoramento com o
conjunto de soluções da Elastic. Depois de alguns meses o time estava muito
maduro, e então tive o desafio de entrar em outro time na posição de Tech
Lead.`,
				logo: ["/images/companies/dasa", "gif", "image/gif"],
			},
			{
				company: "Santander",
				roles: new Map([
					[
						"Desenvolvedor front-end",
						[
							[2018, 10],
							[2019, 3],
						],
					],
				]),
				details: `Trabalhei em um time responsável pelo sistema usado pelos
gerentes de conta. Esse sistema era um monólito construído com Java e JSF.
Meu papel era ajudar a dividi-lo em Frontend e Backend. O novo Frontend foi
construído com Angular X, SASS e testes em Jasmine e Karma, e rodava em
Kubernetes, então eu era responsável por criar as imagens Docker. No
pipeline usávamos Jenkins, e eu também era responsável por criá-lo. Esse
Frontend se conectava a uma API RESTful, mas não trabalhei no Backend em
Java deste projeto.
Trabalhei, porém, em outro Backend, feito em Node.js, responsável por se
comunicar com os totens que controlam as filas das agências. Nesse serviço
usamos Express, WebSockets e, nos testes, Mocha, Chai e Sinon.`,
				logo: ["/images/companies/santander", "gif", "image/gif"],
			},
			{
				company: "Everis",
				roles: new Map([
					[
						"Desenvolvedor front-end",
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
						"Desenvolvedor web front end",
						[
							[2018, 5],
							[2018, 10],
						],
					],
				]),
				details: `Contribuí com o desenvolvimento e a evolução da plataforma
de análise de crédito, com ferramentas como o Serasa Score. Construí e
mantive interfaces web de alta performance usando Node.js, Angular (X),
TypeScript e SASS, com as melhores práticas de UX/UI por meio de um Design
System usado em toda a empresa. Implementei testes automatizados com Karma,
Jasmine e Protractor para garantir a qualidade, a confiabilidade e a
manutenibilidade das aplicações. Também dei suporte aos pipelines de DevOps
e à infraestrutura, usando Bitbucket para o controle de versão, Jenkins para
a orquestração de CI/CD e Docker (junto com práticas de contêineres) para
agilizar builds, deploys e ambientes.`,
				logo: ["/images/companies/serasa", "gif", "image/gif"],
			},
			{
				company: "Capitani",
				roles: new Map([
					[
						"Desenvolvedor web front end",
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
						"Desenvolvedor frontend",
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
						"Desenvolvedor de software",
						[
							[2016, 7],
							[2017, 10],
						],
					],
				]),
				details: `Trabalhei com frontend e backend usando Node.js e
TypeScript, em muitos produtos e subprodutos web. Entre eles, vale mencionar
um e-commerce construído inicialmente como um monólito com ASP, Postgres e
jQuery, usando MVC e a API do MercadoPago. Esse projeto logo foi dividido em
frontend com AngularJS e Bootstrap e backend com Node.js e Express. Por causa
da demanda, surgiu um novo produto, um BI (business intelligence) com
diferentes gráficos e relatórios, usando D3.js; usamos Gulp para automatizar
algumas tarefas e SASS para construir os estilos. Também liderei um projeto
de ponto de venda, usando Angular X e, no backend, as soluções do Firebase
(Cloud Functions e Firestore); nos testes, usamos os recursos nativos do
Angular: Karma, Jasmine e Protractor com Selenium. Nesse trabalho, tive a
iniciativa de criar um sistema de helpdesk para nossos clientes, construído
com Angular 2 ~ 4, Node.js e Loopback. Usávamos Bitbucket e CircleCI para
CI/CD. Não criei o site da empresa, mas trabalhei no SEO e no posicionamento
dele.`,
				logo: ["/images/companies/softclass", "gif", "image/gif"],
			},
		],
		academicList: [
			{
				summary: {
					school: "Estácio",
					course: "Ciência de dados",
				},
				start: {
					year: 2026,
					month: 2,
				},
				end: "Em andamento",
			},
			{
				summary: {
					school: "Ananhaguera",
					course: "Ciência de dados",
				},
				start: {
					year: 2024,
					month: 2,
				},
				end: "Troca de instituição",
			},
			{
				summary: {
					school: "Metodista",
					course: "Analise desenvolvimento de sistemas",
				},
				start: {
					year: 2021,
					month: 2,
				},
				end: "Incompleto",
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
					course: "Comunicação visual",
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
					course: "Desenvolvimento de software",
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
					course: "Inglês",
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
					course: "Montagem e manutenção de micro",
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
