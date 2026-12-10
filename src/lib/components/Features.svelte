<script>
	import Icon from './Icon.svelte';
	import { reveal } from '#lib/actions/reveal.js';

	// The seven headline capabilities.
	const core = [
		{
			icon: 'chat',
			kicker: 'Control · Bot',
			title: 'WhatsApp + web administration',
			copy: 'Run the store from a chat or a full web dashboard. Both stay in sync, so you can work from whichever is closer to hand.',
			wide: true
		},
		{
			icon: 'sync',
			kicker: 'Inventory · Sync',
			title: 'Offline and online inventory, one count',
			copy: 'A sale at the counter updates your website and Instagram stock in real time, so nothing is sold twice.'
		},
		{
			icon: 'pos',
			kicker: 'Retail · POS',
			title: 'Offline-ready POS with hardware',
			copy: 'Keep billing when the internet drops. Works with scanners, thermal printers, cash drawers and scales.'
		},
		{
			icon: 'instagram',
			kicker: 'Social · Publish',
			title: 'Publish straight to Instagram and more',
			copy: 'Add a product once and push it to Instagram, Facebook, Google Shopping and your store in one step.'
		},
		{
			icon: 'users',
			kicker: 'Customers · CRM',
			title: 'CRM included, email + WhatsApp',
			copy: 'Customer profiles, segments, broadcasts and automated follow-ups, with no separate CRM to buy.'
		},
		{
			icon: 'palette',
			kicker: 'Design · Themes',
			title: 'Unlimited customisable themes',
			copy: 'Switch looks as often as you like. Change colours, type and layout without writing code.'
		},
		{
			icon: 'infinity',
			kicker: 'Pricing · Flexible',
			title: 'Lifetime licence or pay as you go',
			copy: 'Pay once and own it, or start on a small monthly plan and scale as you grow.',
			wide: true
		}
	];

	// Additional capabilities that round out the platform.
	const extras = [
		{ icon: 'sparkle', title: 'AI product listings', copy: 'Send a photo; get a title, description, tags and suggested price.' },
		{ icon: 'card', title: 'Payments & GST invoicing', copy: 'UPI, cards, wallets and COD, with GST-ready invoices generated automatically.' },
		{ icon: 'truck', title: 'Shipping & order tracking', copy: 'Courier integrations, label printing and tracking updates sent on WhatsApp.' },
		{ icon: 'bell', title: 'Abandoned cart recovery', copy: 'Automatic WhatsApp and email nudges bring back shoppers who left before paying.' },
		{ icon: 'chart', title: 'Reports in your chat', copy: 'Daily sales, top sellers and low-stock alerts delivered to WhatsApp every morning.' },
		{ icon: 'gift', title: 'Coupons, loyalty & gift cards', copy: 'Run offers across POS and online, and reward repeat customers.' },
		{ icon: 'branch', title: 'Multi-branch & staff roles', copy: 'Manage several outlets and warehouses, with permissions for each team member.' },
		{ icon: 'shield', title: 'Custom domain, SSL & SEO', copy: 'Fast, secure storefronts on your own domain, built so search engines can find them.' }
	];
</script>

<section class="section" id="features">
	<div class="container">
		<header class="section-head">
			<p class="eyebrow" use:reveal><span class="idx">01 /</span> Everything included</p>
			<h2 use:reveal={{ delay: 80 }}>One platform for every <em>counter</em>, feed and inbox.</h2>
			<p class="lede" use:reveal={{ delay: 160 }}>
				SymphoKart replaces the separate store builder, POS, CRM and social scheduler. It is a
				single system, built around how shops actually work.
			</p>
		</header>

		<div class="bento">
			{#each core as f, i}
				<article class="card" class:wide={f.wide} use:reveal={{ delay: (i % 3) * 90 }}>
					<div class="top">
						<span class="num">0{i + 1}</span>
						<span class="mark"><Icon name={f.icon} size={22} /></span>
					</div>
					<div>
						<small>{f.kicker}</small>
						<h3>{f.title}</h3>
						<p>{f.copy}</p>
					</div>
				</article>
			{/each}
		</div>

		<div class="extras-head" use:reveal>
			<p class="eyebrow"><span class="idx">+</span> And there's more</p>
		</div>

		<ul class="rows">
			{#each extras as x, i}
				<li class="row" use:reveal={{ delay: (i % 4) * 60, y: 16 }}>
					<span class="rnum">{String(i + 8).padStart(2, '0')}</span>
					<span class="ricon"><Icon name={x.icon} size={19} /></span>
					<strong>{x.title}</strong>
					<span class="rcopy">{x.copy}</span>
					<span class="rplus"><Icon name="plus" size={16} /></span>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.bento {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 1px;
		background: var(--color-border);
		border: 1px solid var(--color-border);
	}
	.card {
		position: relative;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 3rem;
		min-height: 20rem;
		padding: 2rem;
		background: var(--color-page);
		overflow: hidden;
		transition: background var(--duration-slow) var(--ease-out);
	}
	.card::before {
		content: '';
		position: absolute;
		left: 0;
		top: 0;
		height: 2px;
		width: 100%;
		background: var(--color-primary);
		transform: scaleX(0);
		transform-origin: left;
		transition: transform 0.7s var(--ease-out);
	}
	.card:hover {
		background: #fff;
	}
	.card:hover::before {
		transform: scaleX(1);
	}
	.wide {
		grid-column: span 2;
		background: var(--color-surface-soft);
	}
	.top {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
	}
	.num {
		font-size: 0.62rem;
		color: var(--color-text-faint);
		font-variant-numeric: tabular-nums;
	}
	.mark {
		display: grid;
		place-items: center;
		width: 3rem;
		height: 3rem;
		border: 1px solid var(--color-border);
		color: var(--color-primary);
		transition:
			background var(--duration-normal),
			color var(--duration-normal),
			transform var(--duration-normal) var(--ease-out);
	}
	.card:hover .mark {
		background: var(--color-primary);
		color: #fff;
		transform: translateY(-3px) rotate(-4deg);
	}
	small {
		display: block;
		font-size: 0.6rem;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--color-text-faint);
	}
	h3 {
		margin: 0.55rem 0 0.75rem;
		font-size: clamp(1.55rem, 2.2vw, 2.1rem);
		max-width: 22ch;
	}
	.card p {
		font-size: 0.9rem;
		max-width: 30rem;
	}

	.extras-head {
		margin: clamp(4rem, 7vw, 6rem) 0 1.5rem;
	}
	.row {
		display: grid;
		grid-template-columns: 2rem 2.75rem minmax(12rem, 0.9fr) minmax(0, 1.4fr) 2.75rem;
		align-items: center;
		gap: clamp(0.75rem, 1.6vw, 1.5rem);
		padding: 1.2rem 0;
		border-top: 1px solid var(--color-border);
		transition: padding var(--duration-slow) var(--ease-out);
	}
	.row:last-child {
		border-bottom: 1px solid var(--color-border);
	}
	.row:hover {
		padding-left: 0.75rem;
	}
	.rnum {
		font-size: 0.58rem;
		color: var(--color-text-faint);
		font-variant-numeric: tabular-nums;
	}
	.ricon,
	.rplus {
		display: grid;
		place-items: center;
		width: 2.75rem;
		height: 2.75rem;
		border: 1px solid var(--color-border);
		color: var(--color-primary);
		transition:
			background var(--duration-normal),
			color var(--duration-normal),
			transform var(--duration-normal) var(--ease-out);
	}
	.rplus {
		color: var(--color-text-faint);
	}
	.row:hover .ricon {
		background: var(--color-primary-faint);
	}
	.row:hover .rplus {
		background: var(--color-primary);
		color: #fff;
		transform: rotate(90deg);
	}
	.row strong {
		font-size: 1.1rem;
		font-weight: 600;
		letter-spacing: -0.02em;
	}
	.rcopy {
		font-size: 0.85rem;
		color: var(--color-text-muted);
	}

	@media (max-width: 960px) {
		.bento {
			grid-template-columns: 1fr 1fr;
		}
		.wide {
			grid-column: span 2;
		}
	}
	@media (max-width: 640px) {
		.bento {
			grid-template-columns: 1fr;
		}
		.wide {
			grid-column: auto;
		}
		.card {
			min-height: 0;
		}
		.row {
			grid-template-columns: 2.75rem 1fr;
			row-gap: 0.25rem;
		}
		.rnum,
		.rplus {
			display: none;
		}
		.rcopy {
			grid-column: 2;
		}
	}
</style>
