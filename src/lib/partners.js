import {useSyncExternalStore} from 'react';

// Liens partenaires (apporteurs d'affaires). Chaque partenaire a son propre
// lien, du type https://as-webdev.fr/boutique-en-ligne/?ref=<jeton>. La page de
// vente annonce alors la remise, puis le formulaire de contact indique le
// partenaire dans la demande. Rien n'est déduit automatiquement : la remise
// est appliquée sur le devis, sur la création de la boutique seulement (pas sur
// l'abonnement mensuel).
//
// Le site ne contient que l'empreinte SHA-256 du jeton, jamais le jeton : lire
// le code du site (ou ce dépôt) ne permet pas de retrouver le lien. Pour créer
// un lien, générez un jeton et son empreinte :
//   node -e "const c=require('crypto');const t=c.randomBytes(9).toString('base64url');console.log(t,c.createHash('sha256').update(t).digest('hex'))"
// puis ajoutez l'empreinte ci-dessous et donnez le jeton au partenaire.
//
// Pour retirer un partenaire, supprimez sa ligne ; si son lien circule trop,
// remplacez son empreinte par celle d'un nouveau jeton. `validUntil`
// (AAAA-MM-JJ, inclus) : passé ce jour, le lien est ignoré tout seul.
export const PARTNER_OFFERS = {
	a61c3e037a71b6af9d103b81300df47e188b995fe29f86ad943056f8c517e4c8: {
		partner: 'Melody',
		discountPercent: 10,
		validUntil: '2027-03-31',
	},
};

const STORAGE_KEY = 'asw-partner-ref';

function isExpired({validUntil}) {
	return Boolean(validUntil) && new Date().toISOString().slice(0, 10) > validUntil;
}

/** « 31 mars 2027 » à partir de « 2027-03-31 ». */
export function formatValidUntil(validUntil) {
	return new Intl.DateTimeFormat('fr-FR', {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'}).format(
		new Date(`${validUntil}T00:00:00Z`),
	);
}

async function sha256Hex(text) {
	const digest = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
	return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
}

/** Offre valide pour ce jeton, ou null (jeton inconnu, expiré ou vide). */
async function findOffer(rawRef) {
	const ref = String(rawRef || '').trim();
	if (!ref || ref.length > 64 || !window.crypto?.subtle) return null;
	const hash = await sha256Hex(ref);
	if (!Object.hasOwn(PARTNER_OFFERS, hash)) return null;
	const offer = PARTNER_OFFERS[hash];
	return isExpired(offer) ? null : {ref, ...offer};
}

// Le jeton vient de l'adresse, sinon de la visite en cours : il survit ainsi au
// passage de la page de vente au formulaire. Il est gardé le temps de l'onglet
// (sessionStorage), et rien n'est envoyé tant que le formulaire n'est pas soumis.
async function resolveOffer() {
	const fromUrl = await findOffer(new URLSearchParams(window.location.search).get('ref'));
	if (fromUrl) {
		try {
			window.sessionStorage.setItem(STORAGE_KEY, fromUrl.ref);
		} catch {
			// Stockage indisponible (navigation privée stricte) : l'offre reste
			// valable sur la page en cours.
		}
		return fromUrl;
	}
	try {
		return await findOffer(window.sessionStorage.getItem(STORAGE_KEY));
	} catch {
		return null;
	}
}

// Petit magasin partagé : le calcul (asynchrone) est fait une fois par page,
// puis chaque composant abonné est prévenu du résultat.
let currentOffer = null;
let resolving = null;
const listeners = new Set();

function subscribe(listener) {
	listeners.add(listener);
	if (!resolving) {
		resolving = resolveOffer()
			.catch(() => null)
			.then((offer) => {
				currentOffer = offer;
				listeners.forEach((notify) => notify());
			});
	}
	return () => listeners.delete(listener);
}

/** Offre partenaire active pendant la visite, ou null. Rien au rendu serveur. */
export function usePartnerOffer() {
	return useSyncExternalStore(
		subscribe,
		() => currentOffer,
		() => null,
	);
}
