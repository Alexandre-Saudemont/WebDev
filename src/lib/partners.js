import {useEffect, useSyncExternalStore} from 'react';

// Codes partenaires (apporteurs d'affaires). Un partenaire partage un lien du
// type https://as-webdev.fr/boutique-en-ligne/?code=MELODY : la page de vente
// annonce la remise, puis le formulaire de contact transmet le code avec la
// demande. La remise est appliquée sur le devis, sur la création de la
// boutique seulement (pas sur l'abonnement mensuel).
//
// Pour retirer un partenaire, supprimez sa ligne : un code inconnu est ignoré.
// `validUntil` (AAAA-MM-JJ, inclus) : passé ce jour, le code est ignoré tout
// seul. Pour prolonger l'offre, changez la date.
export const PARTNER_CODES = {
	MELODY: {partner: 'Melody', discountPercent: 10, validUntil: '2027-03-31'},
};

const STORAGE_KEY = 'asw-partner-code';

function isExpired({validUntil}) {
	return Boolean(validUntil) && new Date().toISOString().slice(0, 10) > validUntil;
}

function knownCode(raw) {
	const code = String(raw || '')
		.trim()
		.toUpperCase();
	if (!Object.hasOwn(PARTNER_CODES, code)) return null;
	return isExpired(PARTNER_CODES[code]) ? null : code;
}

/** « 31 mars 2027 » à partir de « 2027-03-31 ». */
export function formatValidUntil(validUntil) {
	return new Intl.DateTimeFormat('fr-FR', {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'}).format(
		new Date(`${validUntil}T00:00:00Z`),
	);
}

// Le code vient de l'adresse, sinon de la visite en cours : il survit ainsi au
// passage de la page de vente au formulaire. Il est gardé le temps de l'onglet
// (sessionStorage), et rien n'est envoyé tant que le formulaire n'est pas soumis.
function readCode() {
	const fromUrl = knownCode(new URLSearchParams(window.location.search).get('code'));
	if (fromUrl) return fromUrl;
	try {
		return knownCode(window.sessionStorage.getItem(STORAGE_KEY));
	} catch {
		return null;
	}
}

const noSubscription = () => () => {};

/** Code partenaire actif pendant la visite, ou null. Rien au rendu serveur. */
export function usePartnerCode() {
	const code = useSyncExternalStore(noSubscription, readCode, () => null);

	useEffect(() => {
		if (!code) return;
		try {
			window.sessionStorage.setItem(STORAGE_KEY, code);
		} catch {
			// Stockage indisponible (navigation privée stricte) : le code reste
			// valable sur la page en cours.
		}
	}, [code]);

	return code ? {code, ...PARTNER_CODES[code]} : null;
}
