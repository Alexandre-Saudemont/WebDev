/* Page en français uniquement pour l'instant : ses textes restent ici plutôt
   que dans translation.json, où check-i18n exigerait les traductions EN/CN
   d'une offre qui n'est pas encore testée sur ces marchés. Les déplacer
   dans translation.json le jour où la page est traduite. */

// Montants en euros : les libellés affichés et les données structurées
// (schema.org) en dérivent, pour ne jamais se contredire
export const PRICE_EUR = {setup: 1490, monthly: 69};

const formatEur = (amount) => `${String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} €`;

export const PRICE = {
	setup: formatEur(PRICE_EUR.setup),
	monthly: formatEur(PRICE_EUR.monthly),
};

export const hero = {
	label: 'Boutique Express',
	title: 'Votre boutique en ligne, prête en une semaine.',
	lead: 'Une boutique soignée, rapide et prête à encaisser, sans payer le prix du sur mesure. Vous choisissez un thème, j’y mets votre marque et vos produits, vous vendez.',
	priceLine: `${PRICE.setup} à la mise en place, puis ${PRICE.monthly} / mois tout compris`,
	primaryCta: 'Demander ma boutique',
	secondaryCta: 'Voir la démo',
	demoUrl: 'https://essentiel.demo.as-webdev.com',
	reassurance: ['Sans engagement de durée', 'Hébergement européen', 'Paiement par carte inclus'],
};

export const themes = {
	label: 'Les thèmes',
	title: 'Une boutique, quatre styles.',
	subtitle: 'Même catalogue, mêmes fonctions : seul l’habillage change. Votre logo et vos couleurs s’ajoutent par-dessus.',
	items: [
		{
			id: 'essentiel',
			name: 'Essentiel',
			forWho: 'Sobre et intemporel, il met les produits au premier plan. Convient à tout type de boutique.',
			url: 'https://essentiel.demo.as-webdev.com',
			live: true,
		},
		{
			id: 'bazar',
			name: 'Bazar',
			forWho: 'Chaleureux et généreux, pensé pour les grands catalogues : quincaillerie, maison, vêtements du quotidien.',
			url: 'https://bazar.demo.as-webdev.com',
		},
		{
			id: 'prestige',
			name: 'Prestige',
			forWho: 'Élégant, titres en capitales et grandes images : mode, cosmétiques, bijoux.',
			url: 'https://prestige.demo.as-webdev.com',
		},
		{
			id: 'nature',
			name: 'Nature',
			forWho: 'Doux et organique : épicerie fine, bio, artisanat, produits locaux.',
			url: 'https://nature.demo.as-webdev.com',
		},
	],
	note: 'Captures de boutiques de démonstration, avec le catalogue d’exemple. Le thème Essentiel se visite en ligne.',
	demoCta: 'Visiter la boutique de démonstration',
};

export const included = {
	label: 'Ce qui est inclus',
	title: 'Tout ce qu’il faut pour vendre, dès le premier jour.',
	items: [
		{
			icon: 'card',
			title: 'Paiement en ligne',
			text: 'Carte bancaire, Apple Pay et Google Pay via Stripe. L’argent arrive directement sur votre compte.',
		},
		{
			icon: 'bell',
			title: 'Alerte à chaque commande',
			text: 'Un e-mail dès qu’une commande tombe, avec le détail des articles et l’adresse de livraison.',
		},
		{
			icon: 'box',
			title: 'Gestion simple',
			text: 'Produits, stocks, commandes et clients se gèrent depuis un tableau de bord, sans toucher au code.',
		},
		{
			icon: 'phone',
			title: 'Pensée pour le mobile',
			text: 'La majorité des achats se font sur téléphone : chaque page y est rapide et lisible.',
		},
		{
			icon: 'shield',
			title: 'Hébergement et sécurité',
			text: 'Hébergement européen, certificat HTTPS, sauvegardes et mises à jour de sécurité, compris dans l’abonnement.',
		},
		{
			icon: 'globe',
			title: 'Votre nom de domaine',
			text: 'Votre boutique à votre adresse, par exemple ma-boutique.fr, configurée pour vous.',
		},
	],
};

export const process = {
	label: 'Comment ça marche',
	title: 'Trois étapes, une semaine.',
	steps: [
		{
			step: '01',
			title: 'Vous choisissez et vous m’envoyez',
			text: 'Un thème, votre logo, vos couleurs et vos produits (un simple tableur suffit).',
		},
		{
			step: '02',
			title: 'Je configure votre boutique',
			text: 'Marque, catalogue, paiement, livraison, nom de domaine : vous validez avant la mise en ligne.',
		},
		{
			step: '03',
			title: 'Vous vendez',
			text: 'Je vous montre le tableau de bord en visio, puis je reste votre interlocuteur pour la suite.',
		},
	],
	delayNote: 'Le délai d’une semaine court à partir de la réception de vos contenus.',
};

export const comparison = {
	label: 'Comparer',
	title: 'Entre le « fais-le toi-même » et l’agence.',
	columns: ['Shopify avec un freelance', 'Agence web', 'Boutique Express'],
	rows: [
		{
			label: 'Mise en place',
			values: ['De quelques centaines à 1 500 €', 'Souvent 5 000 € et plus', PRICE.setup],
		},
		{
			label: 'Chaque mois',
			values: ['Abonnement Shopify (environ 36 €) et applications payantes', 'Maintenance facturée en plus', `${PRICE.monthly}, hébergement et maintenance compris`],
		},
		{
			label: 'Qui s’occupe de la technique',
			values: ['Vous, une fois la boutique livrée', 'L’agence, selon le contrat', 'Moi, en continu'],
		},
		{
			label: 'Votre interlocuteur',
			values: ['Variable', 'Un chef de projet', 'Le développeur qui a construit votre boutique'],
		},
		{
			label: 'Design sur mesure',
			values: ['Selon le thème acheté', 'Oui', 'Non, un thème personnalisé à votre marque'],
		},
	],
	note: 'Prix constatés en 2026 chez des freelances et des agences françaises, à titre indicatif.',
};

export const pricing = {
	label: 'Tarifs',
	title: 'Un prix clair, annoncé avant de commencer.',
	plans: [
		{
			name: 'Boutique Express',
			description: 'Pour lancer une boutique professionnelle rapidement, à budget maîtrisé.',
			priceLabel: 'Mise en place',
			price: PRICE.setup,
			monthly: `puis ${PRICE.monthly} / mois, sans engagement de durée`,
			features: [
				'Un thème au choix, à votre logo et à vos couleurs',
				'Jusqu’à 50 produits mis en ligne',
				'Paiement par carte, Apple Pay et Google Pay',
				'Alerte e-mail à chaque commande',
				'Nom de domaine, hébergement européen, sauvegardes',
				'Maintenance et 1 h de support par mois',
			],
			cta: 'Demander ma boutique',
			href: '/contact',
			highlighted: true,
		},
		{
			name: 'E-commerce sur mesure',
			description: 'Pour un design unique, des fonctions spécifiques ou un grand catalogue.',
			priceLabel: 'À partir de',
			price: '4 000 €',
			monthly: 'maintenance en option',
			features: [
				'Design créé pour votre marque',
				'Pages et fonctionnalités sur mesure',
				'Catalogue de toute taille, import inclus',
				'Intégrations (ERP, logistique, outils métier)',
			],
			cta: 'Voir l’offre',
			href: '/services',
			highlighted: false,
		},
	],
	notes: [
		'Paiement de la mise en place en trois fois : 30 % à la signature, 50 % avant la mise en ligne, le solde à la livraison.',
		'Les frais de transaction Stripe s’appliquent sur chaque paiement par carte. TVA non applicable, art. 293 B du CGI.',
	],
};

export const faq = {
	title: 'Questions fréquentes',
	items: [
		{
			q: 'Est-ce que la boutique m’appartient ?',
			a: 'Votre nom de domaine est à votre nom, et vos données (produits, clients, commandes) vous appartiennent. Si vous arrêtez, je vous remets un export complet pour que vous puissiez les reprendre ailleurs.',
		},
		{
			q: 'Que se passe-t-il si j’arrête l’abonnement ?',
			a: 'L’abonnement est sans engagement de durée. Il couvre l’hébergement, la maintenance et le support : à l’arrêt, la boutique est mise hors ligne et vous récupérez l’export de vos données.',
		},
		{
			q: 'J’ai plus de 50 produits, c’est possible ?',
			a: 'Oui. Les 50 premiers produits sont mis en ligne pour vous ; au-delà, l’import de votre catalogue est chiffré selon son volume. Vous pouvez aussi ajouter vos produits vous-même depuis le tableau de bord, sans limite.',
		},
		{
			q: 'Comment suis-je payé ?',
			a: 'Les paiements passent par Stripe, l’un des leaders du paiement en ligne. L’argent est versé directement sur votre compte bancaire ; je n’y ai jamais accès.',
		},
		{
			q: 'Puis-je modifier ma boutique moi-même ?',
			a: 'Oui : produits, prix, stocks, commandes et clients se gèrent depuis le tableau de bord. Pour changer la mise en page ou ajouter une fonction, on en parle : c’est du développement, chiffré à part.',
		},
		{
			q: 'Quelle différence avec l’offre e-commerce sur mesure ?',
			a: 'La Boutique Express part d’un thème éprouvé, personnalisé à votre marque : c’est ce qui la rend rapide et abordable. L’offre sur mesure crée un design et des fonctions uniques pour votre projet.',
		},
	],
};

export const finalCta = {
	title: 'Prêt à vendre en ligne ?',
	text: 'Décrivez votre activité et vos produits : je vous réponds sous 24 h avec le thème qui vous correspond.',
	button: 'Demander ma boutique',
};

// Affiché seulement quand le visiteur arrive par un lien partenaire (?ref=…)
export const partnerOffer = {
	title: (partner) => `Offre partenaire de ${partner}`,
	text: (percent) =>
		`-${percent} % sur la création de votre boutique, appliqués sur votre devis. L’offre sera mentionnée automatiquement dans votre demande.`,
	conditions: (until) =>
		`Offre valable${until ? ` jusqu’au ${until}` : ''} pour une première boutique, non cumulable avec une autre remise.`,
};
