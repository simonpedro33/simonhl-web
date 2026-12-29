import { getCollection } from 'astro:content';
import { createMarkdownProcessor } from '@astrojs/markdown-remark';
import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from '../consts';

const AUTHOR_NAME = 'Simón P. Hernández Leal';
const AUTHOR_EMAIL = 'simon@simonhl.com';
const AUTHOR_ORCID = 'https://orcid.org/0009-0003-0956-6561';

function stripMdxImports(rawBody) {
	return String(rawBody || '')
		.replace(/^\s*(?:import|export)\s+.+$/gm, '')
		.trim();
}

export async function GET(context) {
	const posts = (
		await getCollection('blog', ({ data }) => data.visibility === 'public')
	).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

	const md = await createMarkdownProcessor({ syntaxHighlight: false });
	const site = context.site ?? new URL(SITE_URL);
	const feedUrl = new URL('/rss.xml', site).toString();

	const items = await Promise.all(
		posts.map(async (post) => {
			let htmlContent = '';
			if (post.body) {
				const rendered = await md.render(stripMdxImports(post.body));
				htmlContent = rendered.code;
			}
			return {
				title: post.data.title,
				description: post.data.description,
				pubDate: post.data.pubDate,
				link: `/blog/${post.id}/`,
				author: `${AUTHOR_EMAIL} (${AUTHOR_NAME})`,
				categories: post.data.tags ?? [],
				content: htmlContent,
				customData: `<dc:creator>${AUTHOR_NAME}</dc:creator>`,
			};
		}),
	);

	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site,
		stylesheet: '/rss/styles.xsl',
		xmlns: {
			atom: 'http://www.w3.org/2005/Atom',
			dc: 'http://purl.org/dc/elements/1.1/',
			content: 'http://purl.org/rss/1.0/modules/content/',
		},
		customData: [
			'<language>es</language>',
			`<managingEditor>${AUTHOR_EMAIL} (${AUTHOR_NAME})</managingEditor>`,
			`<copyright>Creative Commons Attribution 4.0 International (CC BY 4.0) — ${AUTHOR_NAME} (${AUTHOR_ORCID})</copyright>`,
			`<atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />`,
		].join(''),
		items,
	});
}
