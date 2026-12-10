<script>
	import Icon from './Icon.svelte';
	import { reveal } from '#lib/actions/reveal.js';

	// No prices are published here on purpose: both CTAs lead to a conversation.
	// Add figures to `price` when they are final.
	const plans = [
		{
			key: 'lifetime',
			badge: 'Most popular',
			name: 'Lifetime licence',
			pitch: 'Pay once. Own it for good.',
			price: '',
			note: 'One-time payment · no monthly fees',
			points: [
				'Full platform, yours forever',
				'Unlimited themes & products',
				'POS, CRM and bot included',
				'Free updates for the licence term',
				'Priority onboarding & data migration'
			],
			cta: 'Get lifetime pricing',
			dark: true
		},
		{
			key: 'payg',
			name: 'Pay as you go',
			pitch: 'Start small. Scale monthly.',
			price: '',
			note: 'Monthly subscription · cancel anytime',
			points: [
				'Low monthly entry price',
				'Add channels & branches as you grow',
				'Upgrade to lifetime at any time',
				'All core features from day one',
				'Email & WhatsApp support'
			],
			cta: 'See monthly plans'
		}
	];

	const included = [
		'WhatsApp bot',
		'Web admin',
		'Offline POS',
		'Inventory sync',
		'Instagram publishing',
		'Email + WhatsApp CRM',
		'Unlimited themes',
		'GST invoicing',
		'SSL & custom domain'
	];
</script>

<section class="section" id="pricing">
	<div class="container">
		<header class="section-head center">
			<p class="eyebrow" use:reveal><span class="idx">06 /</span> Pricing</p>
			<h2 use:reveal={{ delay: 80 }}>Own it outright, <em>or pay as you grow.</em></h2>
			<p class="lede" use:reveal={{ delay: 160 }}>
				Two ways to buy, both with the full platform. No feature is held back for a higher tier.
			</p>
		</header>

		<div class="plans">
			{#each plans as p, i}
				<article class="plan" class:dark={p.dark} use:reveal={{ delay: i * 120, y: 40 }}>
					{#if p.badge}<span class="badge">{p.badge}</span>{/if}
					<small>0{i + 1}</small>
					<h3>{p.name}</h3>
					<p class="pitch">{p.pitch}</p>
					{#if p.price}<p class="price">{p.price}</p>{/if}
					<p class="note">{p.note}</p>
					<ul>
						{#each p.points as pt}
							<li><Icon name="check" size={15} stroke={2.2} /> {pt}</li>
						{/each}
					</ul>
					<a class="button {p.dark ? 'button-light' : 'button-primary'}" href="#contact">
						{p.cta} <Icon name="arrow" size={16} />
					</a>
				</article>
			{/each}
		</div>

		<div class="incl" use:reveal>
			<span class="eyebrow">Every plan includes</span>
			<ul>
				{#each included as x}
					<li>{x}</li>
				{/each}
			</ul>
		</div>
	</div>
</section>

<style>
	.center {
		margin-inline: auto;
		text-align: center;
		justify-items: center;
	}
	.plans {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1.5rem;
		max-width: 62rem;
		margin-inline: auto;
	}
	.plan {
		position: relative;
		display: flex;
		flex-direction: column;
		padding: clamp(1.8rem, 3vw, 2.8rem);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-card);
		background: #fff;
		transition:
			transform var(--duration-slow) var(--ease-out),
			box-shadow var(--duration-slow) var(--ease-out);
	}
	.plan:hover {
		transform: translateY(-6px);
		box-shadow: var(--shadow-elevated);
	}
	.plan.dark {
		background: var(--color-ink);
		border-color: var(--color-ink);
		color: #fff;
		overflow: hidden;
	}
	.plan.dark::after {
		content: '';
		position: absolute;
		inset: 0;
		pointer-events: none;
		background: linear-gradient(110deg, transparent 48%, #ffffff0a 50%, transparent 52%) 0 0 / 220% 100%;
		animation: sheen 7s ease-in-out infinite;
	}
	.badge {
		position: absolute;
		top: 1.6rem;
		right: 1.6rem;
		padding: 0.3rem 0.7rem;
		font-size: 0.62rem;
		font-weight: 650;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		background: var(--color-primary);
		border-radius: var(--radius-pill);
	}
	small {
		font-size: 0.6rem;
		color: var(--color-text-faint);
	}
	h3 {
		margin: 0.6rem 0 0.4rem;
		font-size: clamp(2rem, 3vw, 2.6rem);
	}
	.pitch {
		font-size: 1rem;
		color: var(--color-text);
	}
	.dark .pitch {
		color: var(--color-primary-soft);
	}
	.price {
		margin-top: 1.2rem;
		font-family: var(--font-display);
		font-size: 3rem;
		color: inherit;
	}
	.note {
		margin-top: 1.4rem;
		padding-bottom: 1.4rem;
		font-size: 0.76rem;
		border-bottom: 1px solid var(--color-border);
	}
	.dark .note {
		border-color: #ffffff1f;
	}
	ul {
		display: grid;
		gap: 0.8rem;
		margin: 1.6rem 0 2.2rem;
		font-size: 0.88rem;
	}
	.plan li {
		display: flex;
		align-items: center;
		gap: 0.6rem;
	}
	.plan li :global(svg) {
		color: var(--color-primary);
		flex-shrink: 0;
	}
	.dark li :global(svg) {
		color: var(--color-primary-soft);
	}
	.plan .button {
		margin-top: auto;
	}
	.incl {
		max-width: 62rem;
		margin: 3rem auto 0;
		display: grid;
		justify-items: center;
		gap: 1.2rem;
	}
	.incl ul {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 0.5rem;
		margin: 0;
	}
	.incl li {
		padding: 0.4rem 0.85rem;
		font-size: 0.76rem;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-pill);
		color: var(--color-text-muted);
		transition:
			border-color var(--duration-normal),
			color var(--duration-normal);
	}
	.incl li:hover {
		border-color: var(--color-primary);
		color: var(--color-primary);
	}
	@media (max-width: 760px) {
		.plans {
			grid-template-columns: 1fr;
		}
	}
</style>
