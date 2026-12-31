// The content that both languages share. Only what is translated has the keys
// `pt` and `en`, so a date, a tag or a link is written once.

const modelBookTags = {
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
};

export default {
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
			date: { year: 2024, month: 3 },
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
			date: { year: 2020, month: 7 },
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
			date: { year: 2018, month: 5 },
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
			date: { year: 2018, month: 5 },
		},
	],
	// From the newest to the oldest
	projectsList: [
		{
			summary: {
				name: "ifood/app-separator",
				description: {
					pt: "Aplicação web usado pelos separadores que atuavam no mercado separando os pedidos.",
					en: "Web application used by order pickers working in stores to separate and prepare customer orders.",
				},
			},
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
				name: "ifood/zoro-capacity-reducer",
				description: {
					pt: "Contribuição na heuristica que reduzia a capacidade usando métricas de SLA e NSU.",
					en: "Contribution to the heuristic that reduced operational capacity based on SLA and NSU metrics.",
				},
			},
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
				description: {
					pt: "Contribuição na heuristica que definia a capacidade máxima usando dados históricos.",
					en: "Contribution to the heuristic that defined maximum capacity using historical data.",
				},
			},
			date: { year: 2025, month: 11 },
			tags: {
				company: ["ifood"],
				category: ["work"],
				technology: ["python", "pandas", "light gbm"],
			},
		},
		{
			summary: {
				name: "ifood/dynamic-capacity",
				description: {
					pt: "Pequena contribuição no worker que aplicava a redução de capacidade e salvava um histórico.",
					en: "Small contribution to the worker responsible for applying capacity reductions and persisting historical records.",
				},
			},
			date: { year: 2025, month: 10 },
			tags: {
				company: ["ifood"],
				category: ["work"],
				technology: ["golang", "pandas"],
			},
		},
		{
			summary: {
				name: "ifood/ifood-design-system",
				description: {
					pt: "Biblioteca de componentes usada em diversos produtos do ifood.",
					en: "Component library used across multiple iFood products.",
				},
			},
			date: { year: 2025, month: 4 },
			tags: {
				company: ["ifood"],
				category: ["work"],
				technology: ["typescript", "react"],
			},
		},
		{
			summary: {
				name: "ifood/rag",
				description: {
					pt: "Contribuição na automação de scripts para ingestão da documentação das bibliotecas do ifood. Utilizado pela busca de LLMs.",
					en: "Contribution to automation scripts for ingesting internal library documentation, later used by LLM-based search systems.",
				},
			},
			date: { year: 2025, month: 3 },
			tags: { company: ["ifood"], category: ["work"], technology: ["python"] },
		},
		{
			summary: {
				name: "ifood/backoffice",
				description: {
					pt: "Contribuição em multiplos microfrontends e bffs que compõem o backoffice do ifood. Usado por colaboradores do Ifood para gerenciar operações internas.",
					en: "Contribution across multiple microfrontends and BFFs that compose the iFood backoffice, used by internal employees to manage operations.",
				},
			},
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
				description: {
					pt: "Contribuição em multiplos microfrontends que compõem o portal de parceiros do ifood. Usado por restaurantes e mercados para gerenciar seus pedidos, cardápios e outras funcionalidades.",
					en: "Contribution across multiple microfrontends that compose the iFood partner portal, used by restaurants and markets to manage orders, menus, and other business features.",
				},
			},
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
				name: "gulpjs/interpret",
				description: {
					pt: "Pequena contribuição para biblioteca que é usada pelo webpack para dar suporte a nova versão do swc.",
					en: "A little contribution for a package that is used by webpack it is to make webpack suport the new version of SWC.",
				},
			},
			date: { year: 2024, month: 4 },
			tags: { category: ["community"], technology: ["javascript"] },
		},
		{
			summary: {
				name: "node-pg-migrate",
				description: {
					pt: "Pequena contribuição para biblioteca do node que é usada para fazer migrações de banco de dados.",
					en: "A little contribuition for a node package that is used to make database migrations.",
				},
			},
			date: { year: 2024, month: 4 },
			tags: { category: ["community"], technology: ["javascript"] },
		},
		{
			summary: {
				name: "git-ai",
				description: {
					pt: "Um pacote que estou criando para gerar mensagens de commit e pull requests baseado em diff e tarefas do jira.",
					en: "A package that generates commit messages and pull requests based on their diff and related tasks.",
				},
			},
			date: { year: 2024, month: 3 },
			tags: { category: ["community"], technology: ["rust"] },
		},
		{
			summary: {
				name: "rust-key-logger",
				description: {
					pt: "Um projeto para estudar as apis de baixo nivel de cada sistema operacional.",
					en: "A project to study more about the low levels api of each OS.",
				},
			},
			date: { year: 2024, month: 2 },
			tags: { category: ["study"], technology: ["rust"] },
		},
		{
			summary: {
				name: "arena-commerce-ai",
				description: {
					pt: "Um chat que usa a API da open AI para responder perguntas relacionadas aos produtos da pagina.",
					en: "A chat that uses the open AI to anwser questions about products in that page.",
				},
			},
			date: { year: 2023, month: 12 },
			tags: {
				company: ["arena"],
				category: ["work"],
				technology: ["typescript", "websockets", "vite", "preact"],
			},
		},
		{
			summary: {
				name: "model-book-frontend",
				description: {
					pt: "Aplicação para armazenar foto de modelos.",
					en: "An application to store photos of models.",
				},
			},
			date: { year: 2023, month: 6 },
			tags: modelBookTags,
		},
		{
			summary: {
				name: "model-book-backend",
				description: {
					pt: "Aplicação backend serveless de baixo custo para armazenar foto de modelos com upload diretamente do navegador.",
					en: "Serveless backend application low cost to store photos of models with photo upload from client-side.",
				},
			},
			date: { year: 2023, month: 6 },
			tags: modelBookTags,
		},
		{
			summary: {
				name: "arena-dashboard",
				description: {
					pt: "Migração de um dashboard para criação de blogs e chats de uma versão legada do react para Next.JS.",
					en: "Migration of a dashboard which is used to create blogs and chats from a old version of React to Next.JS",
				},
			},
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
				name: "jellyfish-webhook",
				description: {
					pt: "Atuação na integração do Datadog com o Jellyfish para métricas de Failure Rate e MTTR.",
					en: "Involvement in the integration of Datadog with Jellyfish for Failure Rate and MTTR metrics.",
				},
			},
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
				name: "actions",
				description: {
					pt: "Implementacao de workflows reutilizaveis no Github actions para serem usados por toda empresa.",
					en: "Implementation of reusable workflows in GitHub Actions to be used across the entire company.",
				},
			},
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
				name: "empire",
				description: {
					pt: "Monorepo que contem boa parte dos frontends na empresa e ferramentas para auxiliar no desenvolvimento.",
					en: "A monorepo that contains a significant portion of the company's front- end applications and tools to assist in development.",
				},
			},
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
				name: "argocd-infracommerce",
				description: {
					pt: "Implementação de um ArgoCD multicluster usando terraform com Helm.",
					en: "Implementation of a multi-cluster ArgoCD using Terraform with Helm.",
				},
			},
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
				name: "jornada-engenheiro-de-software",
				description: {
					pt: "Uma trilha de estudos para meus mentorados.",
					en: "A study roadmap for my mentees.",
				},
			},
			date: { year: 2021, month: 10 },
			tags: {
				category: ["work"],
				technology: ["javascript", "node", "html", "css"],
			},
		},
		{
			summary: {
				name: "backend-vende-mais",
				description: {
					pt: "Um BFF para o App do vendedor que consumia a API do Salesforce.",
					en: "A BFF (Backend for Frontend) for the seller's app that consumed the Salesforce API.",
				},
			},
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
				description: {
					pt: "Um App usando React Native feito para os vendedores que atuavam vendendo seguros nas ruas.",
					en: "An app built using React Native for the salespeople who sold insurance on the streets.",
				},
			},
			date: { year: 2021, month: 8 },
			tags: {
				company: ["groove tech", "stone"],
				category: ["work"],
				technology: ["typescript", "react", "mobx", "jest", "k8s"],
			},
		},
		{
			summary: {
				name: "upper-site",
				description: {
					pt: "Um site conceitual que criei para uma empresa que fundei junto ao meu socio.",
					en: "A conceptual website that I created for a company I co- founded with my partner.",
				},
			},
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
				description: {
					pt: "Projeto desta pagina usando pug typescript css-in-js.",
					en: "Project for this page using Pug, TypeScript, CSS-in -JS.",
				},
			},
			date: { year: 2021, month: 7 },
			tags: {
				category: ["study"],
				technology: ["typescript", "terraform", "webpack", "svg", "pug", "css"],
				cloud: ["aws"],
				service: ["cloudfront", "acm", "s3"],
			},
		},
		{
			summary: {
				name: "rust-simple-parser",
				description: {
					pt: "Um parser de HTML que fiz para estudar rust.",
					en: "A HTML parser that I developed to study Rust.",
				},
			},
			date: { year: 2020, month: 10 },
			tags: { category: ["study"], technology: ["rust", "html"] },
		},
		{
			summary: {
				name: "vue-cli",
				description: {
					pt: "Uma pequena contribuição para a documentção sobre como usar o vue-js com http-server.",
					en: "A small contribution to the documentation on how to use Vue.js with http - server.",
				},
			},
			date: { year: 2020, month: 10 },
			tags: { category: ["community"], technology: ["node", "vue"] },
		},
		{
			summary: {
				name: "react-typescript",
				description: {
					pt: "Um projeto com React para usar como template de setup para outros projetos.",
					en: "A React project to be used as a setup template for other projects.",
				},
			},
			date: { year: 2020, month: 9 },
			tags: {
				category: ["study"],
				technology: ["typescript", "react", "redux", "redux sagas"],
			},
		},
		{
			summary: {
				name: "rust-live-md",
				description: {
					pt: "Meu segundo projeto em rust implementando um editor de markdown usando uma api websockets.",
					en: "My second project in Rust, implementing a Markdown editor using a WebSocket API.",
				},
			},
			date: { year: 2020, month: 7 },
			tags: {
				category: ["study"],
				technology: ["docker", "rust", "html", "css"],
			},
		},
		{
			summary: {
				name: "rust-sorting-algorithms",
				description: {
					pt: "Meu primeiro projeto usando rust implementando alguns algoritimos de ordenação.",
					en: "My first project using Rust, implementing various sorting algorithms.",
				},
			},
			date: { year: 2020, month: 7 },
			tags: { category: ["study"], technology: ["rust"] },
		},
		{
			summary: {
				name: "automation-ui-orelhao",
				description: {
					pt: "Automação feita em cypress usando BDD com geração de relátórios automatizada.",
					en: "Automation implemented in Cypress using BDD (Behavior-Driven Development) with automated report generation.",
				},
			},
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
				description: {
					pt: "BFF (Backend for frontend) usado nos call centers da empresa verificando informações de exames, preços e convênios.",
					en: "A BFF (Backend for Frontend) used in the company's call centers to verify information about exams, prices, and insurance providers.",
				},
			},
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
				description: {
					pt: "Aplicação web usada por operadores da empresa que atuam no call center verificando informações de exames, preços e convênios.",
					en: "A web application used by operators in the company's call center to verify information about exams, prices, and insurance providers.",
				},
			},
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
				name: "frozen",
				description: {
					pt: "Aplicativo progressivo (PWA) usado pela cocierge nos laboratórios da empresa.",
					en: "A Progressive Web Application(PWA) used by the concierge in the company's laboratories.",
				},
			},
			date: { year: 2020, month: 2 },
			tags: {
				company: ["dasa"],
				category: ["work"],
				technology: ["typescript", "docker", "react", "redux", "jest", "k8s"],
			},
		},
		{
			summary: {
				name: "stratus-spa",
				description: {
					pt: "Frontend de uma aplicação que tinha como objetivo encontrar oportunidades de economia na nuvem.",
					en: "The frontend of an application that aimed to find cost- saving opportunities in the cloud.",
				},
			},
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
				description: {
					pt: "Pequena pock sobre micro frontends.",
					en: "A short pocket guide on micro frontends.",
				},
			},
			date: { year: 2020, month: 1 },
			tags: { category: ["study"], technology: ["node", "graphql"] },
		},
		{
			summary: {
				name: "sexy-boy",
				description: {
					pt: "Um site adulto para streamming de video.",
					en: "An adult website for video streaming.",
				},
			},
			date: { year: 2019, month: 10 },
			tags: { category: ["freelancer"], technology: ["node", "graphql"] },
		},
		{
			summary: {
				name: "pock-graphql-middleware",
				description: {
					pt: "Uma prova de conceito para testar o quanto eficiente seria usar GraphQL como BFF.",
					en: "A proof of concept to test the efficiency of using GraphQL as a Backend for Frontend(BFF) approach.",
				},
			},
			date: { year: 2019, month: 5 },
			tags: { category: ["study"], technology: ["node", "graphql"] },
		},
		{
			summary: {
				name: "jogo-da-velha-js",
				description: {
					pt: "Um pacote com o script para impletação de um jogo da velha.",
					en: "A package containing the script for implementing a Tic - Tac - Toe game.",
				},
			},
			date: { year: 2019, month: 4 },
			tags: { category: ["study"], technology: ["typescript"] },
		},
		{
			summary: {
				name: "jogo-da-velha-api",
				description: {
					pt: "Uma api para jogar jogo da velha usando um pacote que criei, junto com web sockets.",
					en: "An API for playing Tic - Tac - Toe using a package I created, along with WebSockets.",
				},
			},
			date: { year: 2019, month: 4 },
			tags: {
				category: ["study"],
				technology: ["node", "typescript", "websockets"],
			},
		},
		{
			summary: {
				name: "bifrost",
				description: {
					pt: "BFF (Backend for frontend) usado nos totens de auto atendimento dos laboratórios da empresa.",
					en: "A BFF(Backend for Frontend) used in the self - service kiosks of the company's laboratories",
				},
			},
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
				description: {
					pt: "Aplicativo progressivo (PWA) usado nos totens de auto atendimento nos laboratórios da empresa.",
					en: "A Progressive Web Application (PWA) used on self-service kiosks in the company's laboratories.",
				},
			},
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
				description: {
					pt: "Site que criei para controlar passageiros em um avião durante o salto, controle de equipamentos etc..",
					en: "API for a website that I created to manage passengers during a skydiving jump, equipment control, and more.",
				},
			},
			date: { year: 2019, month: 2 },
			tags: { category: ["study"], technology: ["node"] },
		},
		{
			summary: {
				name: "manifest-app-api",
				description: {
					pt: "Api para um site que criei para controlar passageiros em um avião durante o salto, controle de equipamentos etc..",
					en: "API for a website that I created to manage passengers during a skydiving jump, equipment control, and more.",
				},
			},
			date: { year: 2019, month: 2 },
			tags: { category: ["study"], technology: ["node"] },
		},
		{
			summary: {
				name: "menu-porn-crawler-api",
				description: {
					pt: "Api para um site para indexar videos adultos de todos os sites.",
					en: "API for a website to index adult videos from all websites.",
				},
			},
			date: { year: 2019, month: 1 },
			tags: { category: ["study"], technology: ["node"] },
		},
		{
			summary: {
				name: "altimetro-br",
				description: {
					pt: "Código de um altimetro que criei para coletar dados durante um salto de paraquedas.",
					en: "The code for an altimeter that I created to collect data during a parachute jump.",
				},
			},
			date: { year: 2018, month: 12 },
			tags: { category: ["study"], technology: ["c++"] },
		},
		{
			summary: {
				name: "queue-code",
				description: {
					pt: "Backend que armazenava o código que é retirado no toten quando o cliente vai até uma agência.",
					en: "A backend that stores the code retrieved from the kiosk when the customer visits a branch.",
				},
			},
			date: { year: 2018, month: 11 },
			tags: {
				company: ["everis", "santander"],
				category: ["work"],
				technology: ["typescript", "node", "express", "jest", "jenkins"],
			},
		},
		{
			summary: {
				name: "pokeapp",
				description: {
					pt: "Aplicação para consumir API do pokemon",
					en: "An application to consume the Pokemon API",
				},
			},
			date: { year: 2018, month: 9 },
			tags: { category: ["study"], technology: ["typescript", "angular"] },
		},
		{
			summary: {
				name: "angular-cli",
				description: {
					pt: "Contribuição para documentação incluindo alguns detalhes para facilitar o entendimento.",
					en: "Contribution to the documentation, including additional details to enhance understanding.",
				},
			},
			date: { year: 2018, month: 9 },
			tags: { category: ["community"], technology: ["typescript", "angular"] },
		},
		{
			summary: {
				name: "fake-api-web",
				description: {
					pt: "Aplicação que disponibilizava uma forma de mockar APIs baseado em contratos, gerando dados fakes ou randomicos.",
					en: "An application that provided a way to mock APIs based on contracts, generating fake or random data.",
				},
			},
			date: { year: 2018, month: 6 },
			tags: { category: ["study"], technology: ["javascript"] },
		},
		{
			summary: {
				name: "serasa-consumidor",
				description: {
					pt: "Projeto do site do serasa consumidor onde o cliente consegue entrar e verificar seu score.",
					en: "The project for the Serasa Consumidor website where customers can log in and check their credit score.",
				},
			},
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
				name: "beer-js-sp",
				description: {
					pt: "Um evento que acontece pelo mundo que tentei organizar aqui no brasil.",
					en: "An event that takes place worldwide that I attempted to organize in Brazil.",
				},
			},
			date: { year: 2018, month: 5 },
			tags: { category: ["community"], technology: ["javascript"] },
		},
		{
			summary: {
				name: "notes",
				description: {
					pt: "Uma trilha de estudos que iniciei criado por mim mesmo.",
					en: "A self - created study track that I initiated.",
				},
			},
			date: { year: 2018, month: 5 },
			tags: { category: ["study"], technology: ["javascript"] },
		},
		{
			summary: {
				name: "fake-api",
				description: {
					pt: "Backend para Fake-Api aplicação que disponibilizava uma forma de mockar APIs baseado em contratos.",
					en: "A backend for Fake - Api, an application that provided a way to mock APIs based on contracts.",
				},
			},
			date: { year: 2018, month: 4 },
			tags: { category: ["study"], technology: ["typescript", "node"] },
		},
		{
			summary: {
				name: "sync-project-extensions",
				description: {
					pt: "Extensão para o vscode que seria como um gerenciador extensões necessarias para determinado projeto.",
					en: "An extension for VS Code that acts as a manager for the required extensions for a specific project.",
				},
			},
			date: { year: 2018, month: 4 },
			tags: { category: ["study"], technology: ["typescript", "node"] },
		},
		{
			summary: {
				name: "hexo",
				description: {
					pt: "Contribuição para o site do Hexo.JS incluindo meu template otimizado para SEO.",
					en: "Contribution to the Hexo.JS website, including my SEO - optimized template.",
				},
			},
			date: { year: 2018, month: 1 },
			tags: { category: ["community"], technology: ["node", "html", "css"] },
		},
		{
			summary: {
				name: "dev-dark-theme",
				description: {
					pt: "Um template tema escuro para ferramenta de criação de blog hexo.",
					en: "A dark - themed template for the Hexo blog creation tool.",
				},
			},
			date: { year: 2017, month: 12 },
			tags: { category: ["study"], technology: ["node", "html"] },
		},
		{
			summary: {
				name: "locastyle",
				description: {
					pt: "Design system da locaweb usado nos frontends da locaweb.",
					en: "Locaweb's design system used in Locaweb's front - end applications.",
				},
			},
			date: { year: 2017, month: 11 },
			tags: {
				company: ["locaweb"],
				category: ["work"],
				technology: ["javascript", "css"],
			},
		},
		{
			summary: {
				name: "lwsite",
				description: {
					pt: "Criador de hot sites feito muito similar com o wix.",
					en: "A creator of sites built with a design and functionality similar to Wix.",
				},
			},
			date: { year: 2017, month: 10 },
			tags: {
				company: ["locaweb"],
				category: ["work"],
				technology: ["vue", "vuex", "jest", "css", "sass"],
			},
		},
		{
			summary: {
				name: "PDV",
				description: {
					pt: "Um aplicação web que atuava como ponto de vendas do sistema ERPClass.",
					en: "A web application that was used as a point of sale for the ERPClass system.",
				},
			},
			date: { year: 2017, month: 10 },
			tags: {
				company: ["softclass"],
				category: ["work"],
				technology: ["angular", "protractor", "jasmine", "karma", "sass"],
			},
		},
		{
			summary: {
				name: "simple-mask-money",
				description: {
					pt: "Um pacote que criei de mascara para input do tipo moeda",
					en: "A npm package I created for input masking of currency type",
				},
			},
			date: { year: 2017, month: 9 },
			tags: { category: ["study"], technology: ["rust", "html"] },
		},
		{
			summary: {
				name: "PDVApi",
				description: {
					pt: "Uma Api para uma aplicação web que atuava como ponto de vendas do sistema ERPClass.",
					en: "An API for a web application that was used as a point of sale for the ERPClass system.",
				},
			},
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
				description: {
					pt: "Backend para o MeAppisa App para notificar quando seus projetos precisem atualizar as dependencias.",
					en: "A backend for the MeAppisa app to notify when your projects need to update their dependencies.",
				},
			},
			date: { year: 2017, month: 8 },
			tags: { category: ["study"], technology: ["node"] },
		},
		{
			summary: {
				name: "dispute-click-frontend",
				description: {
					pt: "Frontend de aplicação web para disputa de cupons de desconto.",
					en: "A web application frontend for discount coupon competitions.",
				},
			},
			date: { year: 2017, month: 8 },
			tags: {
				company: ["softclass"],
				category: ["work"],
				technology: ["angular", "sass"],
			},
		},
		{
			summary: {
				name: "meappisa-app",
				description: {
					pt: "Aplicativo para notificar quando um projeto precisa-se atualizar as dependencias.",
					en: "An application to notify when a project needs to update its dependencies.",
				},
			},
			date: { year: 2017, month: 7 },
			tags: {
				category: ["study"],
				technology: ["typescript", "ionic", "html", "css"],
			},
		},
		{
			summary: {
				name: "dispute-click-backend",
				description: {
					pt: "Backend de aplicação web para disputa de cupons de desconto.",
					en: "A web application backend for discount coupon competitions.",
				},
			},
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
				description: {
					pt: "Aplicação web que exibia o status de sincronização dos dados do ERP com os servidores e o ciclo de vida dos Backups.",
					en: "A web application that displayed the synchronization status of the data between the ERP and the servers, as well as the backup lifecycle.",
				},
			},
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
				description: {
					pt: "Api que salvava o status de sincronização dos dados do ERP com os servidores e o ciclo de vida dos Backups.",
					en: "An API that stored the synchronization status of the data between the ERP and the servers, as well as the backup lifecycle.",
				},
			},
			date: { year: 2017, month: 4 },
			tags: { company: ["softclass"], category: ["work"], technology: ["c#"] },
		},
		{
			summary: {
				name: "ERPStatus Client",
				description: {
					pt: "Um client que monitorava na maquina o status de sincronização dos dados do ERP com os servidore e o ciclo de vida dos Backup.",
					en: "A client monitored on the machine the synchronization status of the data between the ERP and the servers, as well as the backup lifecycle.",
				},
			},
			date: { year: 2017, month: 4 },
			tags: {
				company: ["softclass"],
				category: ["work"],
				technology: ["delphi"],
			},
		},
		{
			summary: {
				name: "CLOUDClass",
				description: {
					pt: "Um sistema verificava o status de sincronização do dados do ERP com o servidor de Backup.",
					en: "A system that checked the synchronization status of the ERP data with the backup server.",
				},
			},
			date: { year: 2017, month: 2 },
			tags: { company: ["softclass"], category: ["work"], technology: ["c#"] },
		},
		{
			summary: {
				name: "ERPClass",
				description: {
					pt: "Um sistema ERP controlava estoque e emitia nota.",
					en: "A ERP system managed inventory and issued invoices.",
				},
			},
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
				description: {
					pt: "Uma aplicação para controlar entrada na academia.",
					en: "An application that I created as a freelancer to control access to a gym in my neighborhood.It printed a card on a specific printer and released the turnstile or not, via barcode on the printed card.",
				},
			},
			date: { year: 2016, month: 10 },
			tags: { category: ["study"], technology: ["c#", "mysql"] },
		},
		{
			summary: {
				name: "encryptor",
				description: {
					pt: "Uma implementação de uma criptorafia assimetrica que criei.",
					en: "Code of an asymmetric cryptography that I created for university.",
				},
			},
			date: { year: 2016, month: 10 },
			tags: { category: ["study"], technology: ["c#"] },
		},
		{
			summary: {
				name: "easy travel",
				description: {
					pt: "Meu primeiro grande projeto foi um TCC para facilitar uma viagem.",
					en: "My first major project was my college final project, in which I developed an application to plan a trip.",
				},
			},
			date: { year: 2015, month: 10 },
			tags: { category: ["study"], technology: ["c#", "mysql"] },
		},
	],
	jobList: [
		{
			company: "Ifood",
			roles: [
				{
					name: { pt: "Engenheiro de software", en: "Software engineer" },
					period: [[2025, 2]],
				},
			],
			details: {
				pt: `Contribuí com três grandes iniciativas na empresa.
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
				en: `I've contributed to three major initiatives within the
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
			},
			logo: ["/images/companies/ifood", "gif", "image/gif"],
		},
		{
			company: "Arena",
			roles: [
				{
					name: { pt: "Engenheiro de software", en: "Software engineer" },
					period: [
						[2023, 3],
						[2025, 2],
					],
				},
			],
			details: {
				pt: `Aqui, estou construindo um produto focado em engajamento de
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
				en: `Here, I’m building a product focused on user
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
			},
			logo: ["/images/companies/arena", "gif", "image/gif"],
		},
		{
			company: "Loft",
			roles: [
				{
					name: { pt: "Engenheiro de software", en: "Software engineer" },
					period: [
						[2022, 4],
						[2023, 3],
					],
				},
			],
			details: {
				pt: `Nesta função, comecei dividindo uma aplicação frontend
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
				en: `In this role, I started by splitting a monolithic frontend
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
			},
			logo: ["/images/companies/loft", "gif", "image/gif"],
		},
		{
			company: "Vitta",
			roles: [
				{
					name: { pt: "Desenvolvedor de back end", en: "Back end developer" },
					period: [
						[2021, 2],
						[2022, 4],
					],
				},
			],
			details: "",
			logo: ["/images/companies/vitta", "gif", "image/gif"],
		},
		{
			company: "Infracommerce",
			roles: [
				{
					name: { pt: "Engenheiro DevOps", en: "DevOps engineer" },
					period: [
						[2021, 11],
						[2022, 2],
					],
				},
			],
			details: "",
			logo: ["/images/companies/infracommerce", "gif", "image/gif"],
		},
		{
			company: "NEOJETS",
			roles: [
				{
					name: { pt: "Engenheiro de software", en: "Software engineer" },
					period: [
						[2021, 6],
						[2021, 10],
					],
				},
			],
			details: "",
			logo: ["/images/companies/neojets", "gif", "image/gif"],
		},
		{
			company: "B2W Digital",
			roles: [
				{
					name: { pt: "Engenheiro de software", en: "Software engineer" },
					period: [
						[2021, 5],
						[2021, 9],
					],
				},
			],
			details: "",
			logo: ["/images/companies/b2w", "gif", "image/gif"],
		},
		{
			company: "Groove Tech",
			roles: [
				{
					name: { pt: "Lider de capitulo", en: "Chapter leader" },
					period: [
						[2021, 2],
						[2022, 7],
					],
				},
				{
					name: { pt: "Lider técnico", en: "Technical leader" },
					period: [
						[2020, 5],
						[2021, 2],
					],
				},
			],
			details: {
				pt: `Como líder técnico nesta função, precisei trabalhar minhas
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
				en: `As a technical lead in this role, I had to address my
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
			},
			logo: ["/images/companies/groove", "gif", "image/gif"],
		},
		{
			company: "Dasa",
			roles: [
				{
					name: { pt: "Lider técnico", en: "Technical leader" },
					period: [
						[2020, 5],
						[2021, 2],
					],
				},
				{
					name: { pt: "Engenheiro de software", en: "Software engineer" },
					period: [
						[2019, 11],
						[2020, 5],
					],
				},
				{
					name: { pt: "Desenvolvedor front end", en: "Front end developer" },
					period: [
						[2019, 2],
						[2019, 11],
					],
				},
			],
			details: {
				pt: `Tive a oportunidade de recrutar pessoas para formar um time
de Frontend, assumindo a liderança do meu time e ajudando as pessoas em
vários pontos além da tecnologia. Nosso time era responsável por contribuir
com a substituição de um monólito de atendimento das unidades. Nossa
estratégia foi usar uma arquitetura de micro frontends com Vue.js, PostCSS
e testes em Jest e, para orquestrar os microsserviços, um BFF em Node.js
com GraphQL e TypeScript. Usávamos GCP com K8s e monitoramento com o
conjunto de soluções da Elastic. Depois de alguns meses o time estava muito
maduro, e então tive o desafio de entrar em outro time na posição de Tech
Lead.`,
				en: `I had the opportunity to recruit people to form a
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
			},
			logo: ["/images/companies/dasa", "gif", "image/gif"],
		},
		{
			company: "Santander",
			roles: [
				{
					name: { pt: "Desenvolvedor front-end", en: "Front-end developer" },
					period: [
						[2018, 10],
						[2019, 3],
					],
				},
			],
			details: {
				pt: `Trabalhei em um time responsável pelo sistema usado pelos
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
				en: `I worked in a team responsible for the system used by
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
			},
			logo: ["/images/companies/santander", "gif", "image/gif"],
		},
		{
			company: "Everis",
			roles: [
				{
					name: { pt: "Desenvolvedor front-end", en: "Front-end developer" },
					period: [
						[2018, 10],
						[2019, 3],
					],
				},
			],
			details: "",
			logo: ["/images/companies/everis", "gif", "image/gif"],
		},
		{
			company: "Serasa",
			roles: [
				{
					name: {
						pt: "Desenvolvedor web front end",
						en: "Web developer front end",
					},
					period: [
						[2018, 5],
						[2018, 10],
					],
				},
			],
			details: {
				pt: `Contribuí com o desenvolvimento e a evolução da plataforma
de análise de crédito, com ferramentas como o Serasa Score. Construí e
mantive interfaces web de alta performance usando Node.js, Angular (X),
TypeScript e SASS, com as melhores práticas de UX/UI por meio de um Design
System usado em toda a empresa. Implementei testes automatizados com Karma,
Jasmine e Protractor para garantir a qualidade, a confiabilidade e a
manutenibilidade das aplicações. Também dei suporte aos pipelines de DevOps
e à infraestrutura, usando Bitbucket para o controle de versão, Jenkins para
a orquestração de CI/CD e Docker (junto com práticas de contêineres) para
agilizar builds, deploys e ambientes.`,
				en: `I contributed to the development and enhancement of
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
			},
			logo: ["/images/companies/serasa", "gif", "image/gif"],
		},
		{
			company: "Capitani",
			roles: [
				{
					name: {
						pt: "Desenvolvedor web front end",
						en: "Web developer front end",
					},
					period: [
						[2018, 5],
						[2018, 10],
					],
				},
			],
			details: "",
			logo: ["/images/companies/capitani", "gif", "image/gif"],
		},
		{
			company: "Locaweb",
			roles: [
				{
					name: { pt: "Desenvolvedor frontend", en: "Frontend developer" },
					period: [
						[2017, 10],
						[2018, 5],
					],
				},
			],
			details: "",
			logo: ["/images/companies/locaweb", "gif", "image/gif"],
		},
		{
			company: "Softclass",
			roles: [
				{
					name: { pt: "Desenvolvedor de software", en: "Software developer" },
					period: [
						[2016, 7],
						[2017, 10],
					],
				},
			],
			details: {
				pt: `Trabalhei com frontend e backend usando Node.js e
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
				en: `I worked with frontend and backend with NodeJS and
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
			},
			logo: ["/images/companies/softclass", "gif", "image/gif"],
		},
	],
	academicList: [
		{
			summary: {
				school: "Estácio",
				course: { pt: "Ciência de dados", en: "Data science" },
			},
			start: { year: 2026, month: 2 },
			end: { pt: "Em andamento", en: "In progress" },
		},
		{
			summary: {
				school: "Ananhaguera",
				course: { pt: "Ciência de dados", en: "Data science" },
			},
			start: { year: 2024, month: 2 },
			end: { pt: "Troca de instituição", en: "Shifted to another institution" },
		},
		{
			summary: {
				school: "Metodista",
				course: {
					pt: "Analise desenvolvimento de sistemas",
					en: "Analisys and development of systems",
				},
			},
			start: { year: 2021, month: 2 },
			end: { pt: "Incompleto", en: "Unfinished" },
		},
		{
			summary: { school: "Udacity", course: "Nanodegree React" },
			start: { year: 2018, month: 5 },
			end: { year: 2018, month: 12 },
		},
		{
			summary: {
				school: "ETEC",
				course: { pt: "Comunicação visual", en: "Visual communication" },
			},
			start: { year: 2015, month: 1 },
			end: { year: 2017, month: 12 },
		},
		{
			summary: {
				school: "ETEC",
				course: {
					pt: "Desenvolvimento de software",
					en: "Software development",
				},
			},
			start: { year: 2014, month: 1 },
			end: { year: 2016, month: 12 },
		},
		{
			summary: { school: "All net", course: { pt: "Inglês", en: "English" } },
			start: { year: 2009, month: 1 },
			end: { year: 2012, month: 12 },
		},
		{
			summary: {
				school: "All net",
				course: {
					pt: "Montagem e manutenção de micro",
					en: "Hardware maintenance",
				},
			},
			start: { year: 2009, month: 1 },
			end: { year: 2012, month: 12 },
		},
	],
};
