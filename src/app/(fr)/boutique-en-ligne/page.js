import BoutiquePage from '@/components/BoutiquePage/BoutiquePage';

const title = 'Boutique en ligne clé en main dès 1 490 €';
const description =
	'Votre boutique e-commerce prête en une semaine : un thème soigné à votre marque, paiement par carte, hébergement européen et maintenance inclus, pour 1 490 € puis 69 € par mois.';

export const metadata = {
	title,
	description,
	alternates: {canonical: '/boutique-en-ligne/'},
	openGraph: {title, description, url: '/boutique-en-ligne/', locale: 'fr_FR'},
};

export default function BoutiqueEnLigne() {
	return <BoutiquePage />;
}
