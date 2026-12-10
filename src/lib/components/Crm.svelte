<script>
	import Icon from './Icon.svelte';
	import { reveal } from '#lib/actions/reveal.js';

	const points = [
		{ icon: 'users', title: 'Every customer, one profile', copy: 'Online orders, POS bills and chat history in a single timeline.' },
		{ icon: 'layers', title: 'Smart segments', copy: 'Repeat buyers, lapsed customers, big spenders. Segments update themselves.' },
		{ icon: 'send', title: 'Broadcast on WhatsApp & email', copy: 'Launch offers to a segment with one message, from the dashboard or the bot.' },
		{ icon: 'bolt', title: 'Automations that sell', copy: 'Birthday offers, win-back sequences, review requests and restock alerts, all set to run automatically.' }
	];

	// illustrative mock-up figures only
	const bars = [
		{ label: 'Delivered', v: 98 },
		{ label: 'Read', v: 84 },
		{ label: 'Clicked', v: 41 },
		{ label: 'Purchased', v: 17 }
	];

	let inView = $state(false);
	/** @param {HTMLElement} node */
	function watch(node) {
		const io = new IntersectionObserver(([e]) => {
			if (e.isIntersecting) {
				inView = true;
				io.disconnect();
			}
		}, { threshold: 0.4 });
		io.observe(node);
		return { destroy: () => io.disconnect() };
	}
</script>

<section class="section" id="crm">
	<div class="container grid">
		<div class="mock" use:reveal={{ y: 40 }} use:watch>
			<div class="camp">
				<div class="ch">
					<div>
						<small>Campaign</small>
						<strong>Festive early access</strong>
					</div>
					<span class="live"><i></i>Sending</span>
				</div>
				<div class="meta">
					<span><Icon name="users" size={14} /> Repeat buyers</span>
					<span><Icon name="chat" size={14} /> WhatsApp</span>
					<span><Icon name="mail" size={14} /> Email</span>
				</div>
				<div class="msgprev">
					Hi Ananya 👋 As one of our regulars, you get first access to the festive collection,
					plus 15% off with code <b>FESTIVE15</b>. Shop before everyone else →
				</div>
				<ul class="bars">
					{#each bars as b, i}
						<li>
							<span>{b.label}</span>
							<span class="track"><b style:width={inView ? `${b.v}%` : '0%'} style:transition-delay="{i * 150}ms"></b></span>
							<em>{b.v}%</em>
						</li>
					{/each}
				</ul>
			</div>
			<div class="toast">
				<span><Icon name="gift" size={16} /></span>
				<div><strong>Win-back automation</strong><small>Sent to 86 lapsed customers today</small></div>
			</div>
		</div>

		<div class="copy">
			<p class="eyebrow" use:reveal><span class="idx">05 /</span> CRM included</p>
			<h2 use:reveal={{ delay: 80 }}>Know your customers. <em>Bring them back.</em></h2>
			<p class="lede" use:reveal={{ delay: 160 }}>
				The CRM is part of the platform, with email and WhatsApp built in, so you can turn
				first-time buyers into regulars without paying for another tool.
			</p>
			<ul class="points">
				{#each points as p, i}
					<li use:reveal={{ delay: 200 + i * 80, y: 16 }}>
						<span><Icon name={p.icon} size={18} /></span>
						<div>
							<strong>{p.title}</strong>
							<p>{p.copy}</p>
						</div>
					</li>
				{/each}
			</ul>
		</div>
	</div>
</section>

<style>
	.grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: clamp(2.5rem, 6vw, 6rem);
		align-items: center;
	}
	.copy h2 {
		margin: 1.2rem 0 1.4rem;
	}
	.points {
		margin-top: 2.2rem;
		display: grid;
		gap: 1.4rem;
	}
	.points li {
		display: grid;
		grid-template-columns: 2.6rem 1fr;
		gap: 1rem;
	}
	.points li > span {
		display: grid;
		place-items: center;
		width: 2.6rem;
		height: 2.6rem;
		background: var(--color-primary-faint);
		color: var(--color-primary);
	}
	.points strong {
		font-weight: 600;
		font-size: 0.98rem;
	}
	.points p {
		font-size: 0.86rem;
		margin-top: 0.15rem;
	}
	.mock {
		position: relative;
		padding: 0 2rem 2rem 0;
	}
	.camp {
		background: #fff;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-card);
		box-shadow: var(--shadow-elevated);
		padding: 1.6rem;
	}
	.ch {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
	}
	.ch small {
		font-size: 0.6rem;
		letter-spacing: 0.16em;
		text-transform: uppercase;
		color: var(--color-text-faint);
	}
	.ch strong {
		display: block;
		font-family: var(--font-display);
		font-size: 1.6rem;
		font-weight: 500;
		letter-spacing: -0.02em;
	}
	.live {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		font-size: 0.66rem;
		font-weight: 600;
		color: var(--color-primary);
		padding: 0.3rem 0.65rem;
		background: var(--color-primary-faint);
		border-radius: var(--radius-pill);
	}
	.live i {
		width: 0.4rem;
		height: 0.4rem;
		border-radius: 50%;
		background: var(--color-primary);
		animation: pulse 2s infinite;
	}
	.meta {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin: 1.1rem 0;
	}
	.meta span {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		font-size: 0.7rem;
		padding: 0.3rem 0.6rem;
		border: 1px solid var(--color-border);
		color: var(--color-text-muted);
	}
	.msgprev {
		padding: 1rem;
		background: var(--color-surface-soft);
		border-left: 2px solid var(--color-primary);
		font-size: 0.84rem;
		line-height: 1.55;
	}
	.msgprev b {
		color: var(--color-primary);
	}
	.bars {
		margin-top: 1.4rem;
		display: grid;
		gap: 0.7rem;
	}
	.bars li {
		display: grid;
		grid-template-columns: 5.5rem 1fr 2.5rem;
		align-items: center;
		gap: 0.8rem;
		font-size: 0.74rem;
	}
	.track {
		height: 6px;
		background: var(--color-surface-soft);
		overflow: hidden;
	}
	.track b {
		display: block;
		height: 100%;
		background: var(--color-primary);
		transition: width 1.4s var(--ease-out);
	}
	.bars em {
		font-style: normal;
		font-variant-numeric: tabular-nums;
		text-align: right;
		color: var(--color-text-muted);
	}
	.toast {
		position: absolute;
		right: 0;
		bottom: 0;
		display: flex;
		align-items: center;
		gap: 0.7rem;
		padding: 0.8rem 1.1rem 0.8rem 0.8rem;
		background: var(--color-ink);
		color: #fff;
		border-radius: var(--radius-card);
		box-shadow: var(--shadow-hero);
		font-size: 0.74rem;
		animation: bob 6s ease-in-out infinite;
	}
	@keyframes bob {
		50% {
			transform: translateY(-8px);
		}
	}
	.toast > span {
		display: grid;
		place-items: center;
		width: 2.1rem;
		height: 2.1rem;
		background: var(--color-primary);
	}
	.toast strong {
		display: block;
		font-weight: 600;
	}
	.toast small {
		color: #ffffff8a;
		font-size: 0.66rem;
	}
	@media (max-width: 960px) {
		.grid {
			grid-template-columns: 1fr;
		}
		.mock {
			order: 2;
		}
	}
	@media (max-width: 520px) {
		.mock {
			padding: 0 0 4rem;
		}
	}
</style>
