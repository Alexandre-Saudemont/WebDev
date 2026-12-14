'use client';

import {Tag} from 'lucide-react';
import {formatValidUntil, usePartnerOffer} from '@/lib/partners';
import {partnerOffer} from './content';

// Bandeau de remise, visible seulement avec un lien partenaire valide (?ref=…)
export default function PartnerBanner() {
	const offer = usePartnerOffer();
	if (!offer) return null;

	const until = offer.validUntil ? formatValidUntil(offer.validUntil) : null;

	return (
		<div className='be-partner' role='status' data-testid='partner-banner'>
			<Tag size={18} aria-hidden='true' className='be-partner-icon' />
			<div>
				<p>
					<strong>{partnerOffer.title(offer.partner)}</strong>
					{' : '}
					{partnerOffer.text(offer.discountPercent)}
				</p>
				<p className='be-partner-conditions'>{partnerOffer.conditions(until)}</p>
			</div>
		</div>
	);
}
