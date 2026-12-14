import {useEffect, useSyncExternalStore} from 'react';

// Liens partenaires (apporteurs d'affaires). Chaque partenaire a son propre
// lien, avec un jeton impossible à deviner, par exemple :
//   https://as-webdev.fr/boutique-en-ligne/?ref=d7r9b6zu
// La page de vente annonce alors la remise, puis le formulaire de contact
// indique le partenaire dans la demande. Rien n'est déduit automatiquement :
// la remise est appliquée sur le devis, sur la création de la boutique
// seulement (pas sur l'abonnement mensuel).
//
// Pour retirer un partenaire, supprimez sa ligne ; s'il faut changer son lien
// (lien qui circule trop), changez le jeton. Un jeton inconnu est ignoré.
// `validUntil` (AAAA-MM-JJ, inclus) : passé ce jour, le lien est ignoré tout
// seul. Pour prolonger l'offre, changez la date.
export const PARTNER_LINKS = {
	d7r9b6zu: {partner: 'Melody', discountPercent: 10, validUntil: '2027-03-31'},
};

const STORAGE_KEY = 'asw-partner-ref';

function isExpired({validUntil}) {
	return Boolean(validUntil) && new Date().toISOString().slice(0, 10) > validUntil;
}

function knownRef(raw) {
	const ref = String(raw || '')
		.trim()
		.toLowerCase();
	if (!Object.hasOwn(PARTNER_LINKS, ref)) return null;
	return isExpired(PARTNER_LINKS[ref]) ? null : ref;
}

/** « 31 mars 2027 » à partir de « 2027-03-31 ». */
export function formatValidUntil(validUntil) {
	return new Intl.DateTimeFormat('fr-FR', {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'}).format(
		new Date(`${validUntil}T00:00:00Z`),
	);
}

// Le jeton vient de l'adresse, sinon de la visite en cours : il survit ainsi au
// passage de la page de vente au formulaire. Il est gardé le temps de l'onglet
// (sessionStorage), et rien n'est envoyé tant que le formulaire n'est pas soumis.
function readRef() {
	const fromUrl = knownRef(new URLSearchParams(window.location.search).get('ref'));
	if (fromUrl) return fromUrl;
	try {
		return knownRef(window.sessionStorage.getItem(STORAGE_KEY));
	} catch {
		return null;
	}
}

const noSubscription = () => () => {};

/** Offre partenaire active pendant la visite, ou null. Rien au rendu serveur. */
export function usePartnerOffer() {
	const ref = useSyncExternalStore(noSubscription, readRef, () => null);

	useEffect(() => {
		if (!ref) return;
		try {
			window.sessionStorage.setItem(STORAGE_KEY, ref);
		} catch {
			// Stockage indisponible (navigation privée stricte) : l'offre reste
			// valable sur la page en cours.
		}
	}, [ref]);

	return ref ? {ref, ...PARTNER_LINKS[ref]} : null;
}
