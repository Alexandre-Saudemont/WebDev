'use client';

import {Tag} from 'lucide-react';
import {usePartnerCode} from '@/lib/partners';
import {partnerOffer} from './content';

// Bandeau de remise, visible seulement avec un code partenaire valide
export default function PartnerBanner() {
	const partner = usePartnerCode();
	if (!partner) return null;

	return (
		<p className='be-partner' role='status' data-testid='partner-banner'>
			<Tag size={18} aria-hidden='true' className='be-partner-icon' />
			<span>
				<strong>{partnerOffer.title(partner.code)}</strong>
				{' : '}
				{partnerOffer.text(partner.discountPercent, partner.partner)}
			</span>
		</p>
	);
}
