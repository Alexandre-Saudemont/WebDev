'use client';

import {useState} from 'react';
import Image from 'next/image';
import {ExternalLink} from 'lucide-react';
import BrowserFrame from '@/components/BrowserFrame/BrowserFrame';
import PhoneFrame from '@/components/PhoneFrame/PhoneFrame';

/* Onglets accessibles (rôles ARIA tablist / tab / tabpanel) : le visiteur
   compare les thèmes sans quitter la page. Un thème marqué `live` a une
   boutique de démonstration déployée : son onglet propose de la visiter. */
export default function ThemeShowcase({items, demoCta}) {
	const [activeId, setActiveId] = useState(items[0].id);
	const active = items.find((item) => item.id === activeId) ?? items[0];

	function onKeyDown(event) {
		const index = items.findIndex((item) => item.id === activeId);
		const offset = {ArrowRight: 1, ArrowLeft: -1}[event.key];
		if (!offset) return;
		event.preventDefault();
		const next = items[(index + offset + items.length) % items.length];
		setActiveId(next.id);
		document.getElementById(`be-tab-${next.id}`)?.focus();
	}

	return (
		<div className='be-themes'>
			<div className='be-tabs' role='tablist' aria-label='Thèmes de boutique' onKeyDown={onKeyDown}>
				{items.map((item) => {
					const selected = item.id === activeId;
					return (
						<button
							key={item.id}
							id={`be-tab-${item.id}`}
							type='button'
							role='tab'
							aria-selected={selected}
							aria-controls='be-theme-panel'
							tabIndex={selected ? 0 : -1}
							className={`be-tab ${selected ? 'be-tab--active' : ''}`}
							onClick={() => setActiveId(item.id)}
						>
							{item.name}
						</button>
					);
				})}
			</div>

			<div id='be-theme-panel' role='tabpanel' aria-labelledby={`be-tab-${active.id}`} className='be-theme-panel'>
				<p className='be-theme-for'>{active.forWho}</p>
				<div className='be-theme-visual'>
					<div className='be-theme-desktop'>
						<BrowserFrame url={active.url}>
							<Image
								key={`${active.id}-desktop`}
								src={`/img/boutique/${active.id}-desktop.webp`}
								alt={`Page d’accueil d’une boutique avec le thème ${active.name}, sur ordinateur`}
								width={1280}
								height={800}
								className='be-shot'
							/>
						</BrowserFrame>
					</div>
					<div className='be-theme-phone'>
						<PhoneFrame>
							<Image
								key={`${active.id}-mobile`}
								src={`/img/boutique/${active.id}-mobile.webp`}
								alt={`La même boutique avec le thème ${active.name}, sur téléphone`}
								width={390}
								height={844}
								className='be-shot be-shot--phone'
							/>
						</PhoneFrame>
					</div>
				</div>
				{active.live && (
					<p className='be-theme-demo'>
						<a href={active.url} target='_blank' rel='noopener' aria-label={`${demoCta} ${active.name} (nouvel onglet)`}>
							{demoCta} {active.name}
							<ExternalLink size={15} aria-hidden='true' />
						</a>
					</p>
				)}
			</div>
		</div>
	);
}
