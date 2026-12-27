// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

export const SITE_NAME = 'SimonHL';
export const SITE_TITLE =
	'SimonHL · Laboratorio independiente de software, microempresas y agentes de IA';
export const SITE_DESCRIPTION =
	'Simón P. Hernández Leal — Antropólogo e ingeniero de software. Construyo microempresas, agentes de IA (Robot Army) y artefactos abiertos en un laboratorio de una sola persona.';

export const SITE_URL = 'https://simonhl.com';

export const PERSON_SAME_AS = [
	'https://www.linkedin.com/in/simonloyal/',
	'https://github.com/simonpedro33',
	'https://dev.to/simonloyal',
	'https://x.com/SimonLoyal',
	'https://www.youtube.com/@SimonHernandez',
	'https://bsky.app/profile/simonloyal.bsky.social',
	'https://mastodon.social/@simonloyal',
	'https://orcid.org/0009-0003-0956-6561',
	'https://www.f6s.com/member/simnp.hernndezleal',
	'https://adplist.org/mentors/simon-hernandez-mqglmyfp',
] as const;

export const PERSON_WEBSITE_JSON_LD = {
	'@context': 'https://schema.org',
	'@graph': [
		{
			'@type': 'Person',
			'@id': `${SITE_URL}/#person`,
			name: 'Simón P. Hernández Leal',
			alternateName: ['SimonHL', 'Simón Hernández', 'SimonLoyal'],
			url: `${SITE_URL}/`,
			image: 'https://assets.simonhl.com/web/profile/simon-portrait-2026.webp',
			identifier: {
				'@type': 'PropertyValue',
				propertyID: 'ORCID',
				value: '0009-0003-0956-6561',
				url: 'https://orcid.org/0009-0003-0956-6561',
			},
			jobTitle: 'Fundador · Solopreneur Venture Builder & Arquitecto de Sistemas de IA',
			description:
				'Antropólogo tecnológico y constructor de microempresas, sistemas soberanos en disco y agentes de IA (Robot Army) en SimonHL Venture Lab.',
			email: 'mailto:simon@simonhl.com',
			alumniOf: {
				'@type': 'CollegeOrUniversity',
				name: 'Universidad Central de Venezuela',
			},
			worksFor: {
				'@type': 'Organization',
				name: 'SimonHL Venture Lab',
				url: `${SITE_URL}/`,
			},
			knowsAbout: [
				'Recursive Sovereignty Model (RSM)',
				'Agentes de IA',
				'Inteligencia Artificial Aplicada',
				'Arquitectura de Software',
				'Automatización',
				'Antropología Aplicada',
				'Microempresas',
				'Personal Venture Factory',
			],
			sameAs: [...PERSON_SAME_AS],
		},
		{
			'@type': 'WebSite',
			'@id': `${SITE_URL}/#website`,
			url: `${SITE_URL}/`,
			name: SITE_NAME,
			description: SITE_DESCRIPTION,
			inLanguage: 'es-ES',
			author: { '@id': `${SITE_URL}/#person` },
			publisher: { '@id': `${SITE_URL}/#person` },
		},
		{
			'@type': 'ScholarlyArticle',
			'@id': 'https://doi.org/10.5281/zenodo.24664355',
			name: 'System Vivens: Recursive Sovereignty Model (RSM / Ordo Vivens)',
			alternateName: [
				'Recursive Sovereignty Model (RSM)',
				'Ordo Vivens',
				'System Vivens',
			],
			url: 'https://doi.org/10.5281/zenodo.24664355',
			sameAs: [
				'https://zenodo.org/records/24664355',
				'https://doi.org/10.5281/zenodo.20365960',
				'https://openalex.org/works/W7162257914',
			],
			identifier: [
				{
					'@type': 'PropertyValue',
					propertyID: 'DOI',
					value: '10.5281/zenodo.24664355',
					url: 'https://doi.org/10.5281/zenodo.24664355',
				},
				{
					'@type': 'PropertyValue',
					propertyID: 'DOI',
					value: '10.5281/zenodo.20365960',
					url: 'https://doi.org/10.5281/zenodo.20365960',
				},
				{
					'@type': 'PropertyValue',
					propertyID: 'OpenAlex',
					value: 'W7162257914',
					url: 'https://openalex.org/works/W7162257914',
				},
			],
			author: { '@id': `${SITE_URL}/#person` },
			publisher: {
				'@type': 'Organization',
				name: 'Zenodo (CERN)',
				url: 'https://zenodo.org/',
			},
		},
	],
};
