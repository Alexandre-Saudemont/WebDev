import {SITE_URL as BASE_URL} from '@/lib/site';

export const dynamic = 'force-static';

const ROUTES = [
	{path: '/', priority: 1},
	{path: '/services/', priority: 0.9},
	{path: '/contact/', priority: 0.9},
	{path: '/projects/', priority: 0.8},
	{path: '/about/', priority: 0.7},
];

const LANG_PREFIXES = {fr: '', en: '/en', 'zh-CN': '/cn'};

// Pages publiées en français uniquement, donc sans alternates de langue
const FR_ONLY_ROUTES = [{path: '/boutique-en-ligne/', priority: 0.9}];

export default function sitemap() {
	const frOnly = FR_ONLY_ROUTES.map(({path, priority}) => ({
		url: `${BASE_URL}${path}`,
		lastModified: new Date(),
		changeFrequency: 'monthly',
		priority,
	}));

	const translated = ROUTES.flatMap(({path, priority}) =>
		Object.entries(LANG_PREFIXES).map(([hreflang, prefix]) => ({
			url: `${BASE_URL}${prefix}${path}`,
			lastModified: new Date(),
			changeFrequency: 'monthly',
			priority: hreflang === 'fr' ? priority : priority - 0.1,
			alternates: {
				languages: Object.fromEntries(
					Object.entries(LANG_PREFIXES).map(([hl, p]) => [hl, `${BASE_URL}${p}${path}`]),
				),
			},
		})),
	);

	return [...frOnly, ...translated];
}
