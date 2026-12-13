import BoutiquePage from '@/components/BoutiquePage/BoutiquePage';
import {PRICE, PRICE_EUR, faq} from '@/components/BoutiquePage/content';
import {shareMetadata} from '@/lib/pageMetadata';
import {SITE_URL} from '@/lib/site';

const path = '/boutique-en-ligne/';
const title = `Boutique en ligne clé en main dès ${PRICE.setup}`;
const description = `Votre boutique e-commerce prête en une semaine : un thème soigné à votre marque, paiement par carte, hébergement européen et maintenance inclus, pour ${PRICE.setup} puis ${PRICE.monthly} par mois.`;

export const metadata = {
	title,
	description,
	// Page en français uniquement : pas d'alternates de langue
	alternates: {canonical: path},
	...shareMetadata({title: `${title} — AS-WebDev`, description, url: path, lang: 'fr'}),
};

// Données structurées : l'offre (mise en place puis abonnement) et la FAQ
const jsonLd = {
	'@context': 'https://schema.org',
	'@graph': [
		{
			'@type': 'Service',
			'@id': `${SITE_URL}${path}#service`,
			name: 'Boutique Express',
			serviceType: 'Création de boutique en ligne',
			description,
			url: `${SITE_URL}${path}`,
			provider: {'@id': `${SITE_URL}/#business`},
			areaServed: {'@type': 'Country', name: 'France'},
			offers: {
				'@type': 'Offer',
				price: PRICE_EUR.setup,
				priceCurrency: 'EUR',
				description: `Mise en place, puis ${PRICE.monthly} par mois sans engagement de durée`,
				priceSpecification: [
					{'@type': 'UnitPriceSpecification', price: PRICE_EUR.setup, priceCurrency: 'EUR'},
					{
						'@type': 'UnitPriceSpecification',
						price: PRICE_EUR.monthly,
						priceCurrency: 'EUR',
						referenceQuantity: {'@type': 'QuantitativeValue', value: 1, unitCode: 'MON'},
					},
				],
			},
		},
		{
			'@type': 'FAQPage',
			mainEntity: faq.items.map(({q, a}) => ({
				'@type': 'Question',
				name: q,
				acceptedAnswer: {'@type': 'Answer', text: a},
			})),
		},
	],
};

// « < » échappé : aucun texte ne peut refermer la balise script
const jsonLdHtml = JSON.stringify(jsonLd).replace(/</g, '\\u003c');

export default function BoutiqueEnLigne() {
	return (
		<>
			<script type='application/ld+json' dangerouslySetInnerHTML={{__html: jsonLdHtml}} />
			<BoutiquePage />
		</>
	);
}
