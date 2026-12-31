const contacts_raw = {
	email: "coder.marcos@gmail.com",
	phone: "55 11 9 7135-3293",
};

const address = {
	url: "https://goo.gl/maps/ywxZKJTAh6d33wSY8",
	cep: "09406330",
	street: "Rua Iraja",
	city: "Ribeirão pires",
	state: "SP",
};

const nick = "codermarcos";
const phoneDigits = contacts_raw.phone.replace(/[^0-9]+/g, "");

const site = "https://mr.codermarcos.zone/";

const common = {
	nick,
	address,
	contacts_raw,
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
			href: `https://api.whatsapp.com/send?phone=${phoneDigits}`,
		},
		phone: {
			text: contacts_raw.phone,
			href: `tel:${phoneDigits}`,
		},
		maps: {
			text: `${address.city} - ${address.state}`,
			href: address.url,
		},
	},
	photo: {
		file: "/images/profile",
		type: "image/jpeg",
		ext: "jpg",
	},
	name: "Marcos Gonçalves De Carvalho",
	site,
	// Portuguese is in the root of dist
	pages: {
		"pt-BR": site,
		"en-US": `${site}en/`,
	},
};

export default common;
