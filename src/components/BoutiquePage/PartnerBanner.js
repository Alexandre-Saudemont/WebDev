'use client';

import {Tag} from 'lucide-react';
import {formatValidUntil, usePartnerCode} from '@/lib/partners';
import {partnerOffer} from './content';

// Bandeau de remise, visible seulement avec un code partenaire valide
export default function PartnerBanner() {
	const partner = usePartnerCode();
	if (!partner) return null;

	const until = partner.validUntil ? formatValidUntil(partner.validUntil) : null;

	return (
		<div className='be-partner' role='status' data-testid='partner-banner'>
			<Tag size={18} aria-hidden='true' className='be-partner-icon' />
			<div>
				<p>
					<strong>{partnerOffer.title(partner.code)}</strong>
					{' : '}
					{partnerOffer.text(partner.discountPercent, partner.partner)}
				</p>
				<p className='be-partner-conditions'>{partnerOffer.conditions(until)}</p>
			</div>
		</div>
	);
}
