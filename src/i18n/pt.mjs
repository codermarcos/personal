import common from "./common.mjs";
import getContent from "./translate.mjs";
import loadStyles from "./styles.mjs";
import util from "./util.mjs";

const description =
	"Marcos Gonçalves ou codermarcos é um engenheiro de software que ama desafios e resolver problemas, aqui tem um pouco de sua carreira.";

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

const content = await getContent("pt", new URL(import.meta.url));

export default {
	...(await loadStyles()),
	util,
	description,
	meta: {
		ogLocale: "pt_BR",
		ogTitle: "codermarcos - Experiências de Marcos Gonçalves De Carvalho",
		keywords:
			"codermarcos, Marcos Gonçalves De Carvalho, Frontend, Backend, Devops, Programmer, Developer, Engineer",
	},
	args: {
		...common,
		...content,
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
		skillZone: "Áreas de conhecimento",
		skillZoneDescription:
			"Minhas zonas de conhecimento divididas em um gráfico de pizza 4/8 para Frontend, 1/8 para Devops e 3/8 para Backend",
		currently: "Atualmente",
		monthsOfYear,
	},
};
