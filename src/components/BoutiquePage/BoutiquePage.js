import Image from 'next/image';
import Link from '@/components/LocaleLink';
import BrowserFrame from '@/components/BrowserFrame/BrowserFrame';
import PhoneFrame from '@/components/PhoneFrame/PhoneFrame';
import {ArrowRight, BellRing, Check, CreditCard, ExternalLink, Globe, Package, ShieldCheck, Smartphone} from 'lucide-react';
import PartnerBanner from './PartnerBanner';
import ThemeShowcase from './ThemeShowcase';
import {comparison, faq, finalCta, hero, included, pricing, process, themes} from './content';
import './BoutiquePage.css';

const ICONS = {
	card: CreditCard,
	bell: BellRing,
	box: Package,
	phone: Smartphone,
	shield: ShieldCheck,
	globe: Globe,
};

function SectionHead({label, title, subtitle}) {
	return (
		<div className='be-head'>
			<div data-reveal className='section-label'>
				{label}
			</div>
			<h2 data-reveal className='be-h2'>
				{title}
			</h2>
			{subtitle && (
				<p data-reveal className='be-sub'>
					{subtitle}
				</p>
			)}
		</div>
	);
}

export default function BoutiquePage() {
	return (
		<div className='be-page'>
			{/* Hero */}
			<header className='be-hero'>
				<div className='be-hero-text'>
					<div data-reveal className='section-label'>
						{hero.label}
					</div>
					<h1 data-reveal className='be-h1 gradient-heading'>
						{hero.title}
					</h1>
					<p data-reveal className='be-lead'>
						{hero.lead}
					</p>
					<p data-reveal className='be-price-line'>
						{hero.priceLine}
					</p>
					<PartnerBanner />
					<div data-reveal className='be-hero-ctas'>
						<Link href='/contact' className='btn-primary'>
							{hero.primaryCta}
							<ArrowRight size={18} aria-hidden='true' />
						</Link>
						<a
							href={hero.demoUrl}
							target='_blank'
							rel='noopener'
							className='be-btn-ghost'
							aria-label={`${hero.secondaryCta} (nouvel onglet)`}
						>
							{hero.secondaryCta}
							<ExternalLink size={16} aria-hidden='true' />
						</a>
					</div>
					<ul data-reveal className='be-reassurance'>
						{hero.reassurance.map((item) => (
							<li key={item}>
								<Check size={15} aria-hidden='true' />
								{item}
							</li>
						))}
					</ul>
				</div>
				<div data-reveal className='be-hero-visual' aria-hidden='true'>
					<div className='be-hero-desktop'>
						<BrowserFrame url={themes.items[0].url}>
							<Image
								src='/img/boutique/essentiel-desktop.webp'
								alt=''
								width={1280}
								height={800}
								priority
								className='be-shot'
							/>
						</BrowserFrame>
					</div>
					<div className='be-hero-phone'>
						<PhoneFrame>
							<Image
								src='/img/boutique/bazar-mobile.webp'
								alt=''
								width={390}
								height={844}
								priority
								className='be-shot be-shot--phone'
							/>
						</PhoneFrame>
					</div>
				</div>
			</header>

			{/* Thèmes */}
			<section id='themes' className='be-section'>
				<SectionHead label={themes.label} title={themes.title} subtitle={themes.subtitle} />
				<div data-reveal>
					<ThemeShowcase items={themes.items} demoCta={themes.demoCta} />
				</div>
				<p className='be-note'>{themes.note}</p>
			</section>

			{/* Inclus */}
			<section className='be-section'>
				<SectionHead label={included.label} title={included.title} />
				<ul className='be-features'>
					{included.items.map((item, index) => {
						const Icon = ICONS[item.icon];
						return (
							<li
								key={item.title}
								data-reveal
								data-spotlight
								className='be-feature'
								style={{'--reveal-delay': `${index * 70}ms`}}
							>
								<span className='be-feature-icon'>
									<Icon size={20} aria-hidden='true' />
								</span>
								<h3 className='be-feature-title'>{item.title}</h3>
								<p className='be-feature-text'>{item.text}</p>
							</li>
						);
					})}
				</ul>
			</section>

			{/* Étapes */}
			<section className='be-section'>
				<SectionHead label={process.label} title={process.title} />
				<ol className='be-steps'>
					{process.steps.map((step) => (
						<li key={step.step} data-reveal className='be-step'>
							<span className='be-step-num'>{step.step}</span>
							<h3 className='be-step-title'>{step.title}</h3>
							<p className='be-step-text'>{step.text}</p>
						</li>
					))}
				</ol>
				<p className='be-note'>{process.delayNote}</p>
			</section>

			{/* Comparatif */}
			<section className='be-section'>
				<SectionHead label={comparison.label} title={comparison.title} />
				<div data-reveal className='be-table-wrap'>
					<table className='be-table'>
						<thead>
							<tr>
								<td />
								{comparison.columns.map((column, index) => (
									<th
										key={column}
										scope='col'
										className={index === comparison.columns.length - 1 ? 'be-col-ours' : undefined}
									>
										{column}
									</th>
								))}
							</tr>
						</thead>
						<tbody>
							{comparison.rows.map((row) => (
								<tr key={row.label}>
									<th scope='row'>{row.label}</th>
									{row.values.map((value, index) => (
										<td
											key={index}
											data-label={comparison.columns[index]}
											className={index === row.values.length - 1 ? 'be-col-ours' : undefined}
										>
											{value}
										</td>
									))}
								</tr>
							))}
						</tbody>
					</table>
				</div>
				<p className='be-note'>{comparison.note}</p>
			</section>

			{/* Tarifs */}
			<section className='be-section' id='tarifs'>
				<SectionHead label={pricing.label} title={pricing.title} />
				<div className='be-partner-wrap'>
					<PartnerBanner />
				</div>
				<div className='be-plans'>
					{pricing.plans.map((plan) => (
						<div
							key={plan.name}
							data-reveal
							data-spotlight
							className={`be-plan ${plan.highlighted ? 'be-plan--highlighted' : ''}`}
						>
							<h3 className='be-plan-name'>{plan.name}</h3>
							<p className='be-plan-desc'>{plan.description}</p>
							<div className='be-plan-label'>{plan.priceLabel}</div>
							<div className='be-plan-price'>{plan.price}</div>
							<div className='be-plan-monthly'>{plan.monthly}</div>
							<ul className='be-plan-features'>
								{plan.features.map((feature) => (
									<li key={feature}>
										<Check size={16} aria-hidden='true' />
										{feature}
									</li>
								))}
							</ul>
							<Link
								href={plan.href}
								className={plan.highlighted ? 'btn-primary be-plan-cta' : 'be-btn-ghost be-plan-cta'}
							>
								{plan.cta}
							</Link>
						</div>
					))}
				</div>
				<div className='be-plan-notes'>
					{pricing.notes.map((note) => (
						<p key={note}>{note}</p>
					))}
				</div>
			</section>

			{/* FAQ */}
			<section className='be-section be-faq'>
				<h2 data-reveal className='be-h2'>
					{faq.title}
				</h2>
				<div data-reveal className='be-faq-list'>
					{faq.items.map((item) => (
						<details key={item.q} className='be-faq-item'>
							<summary className='be-faq-q'>{item.q}</summary>
							<p className='be-faq-a'>{item.a}</p>
						</details>
					))}
				</div>
			</section>

			{/* Appel final */}
			<section className='be-section'>
				<div data-reveal className='be-final'>
					<div className='be-final-glow' aria-hidden='true' />
					<h2 className='be-h2'>{finalCta.title}</h2>
					<p className='be-sub'>{finalCta.text}</p>
					<Link href='/contact' className='btn-primary'>
						{finalCta.button}
						<ArrowRight size={18} aria-hidden='true' />
					</Link>
				</div>
			</section>
		</div>
	);
}
