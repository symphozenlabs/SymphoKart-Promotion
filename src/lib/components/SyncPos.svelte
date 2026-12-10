<script>
	import { fade, fly } from 'svelte/transition';
	import Icon from './Icon.svelte';
	import { reveal } from '#lib/actions/reveal.js';

	const R = 215;
	const nodes = [
		{ icon: 'pos', label: 'Counter POS' },
		{ icon: 'globe', label: 'Web store' },
		{ icon: 'instagram', label: 'Instagram' },
		{ icon: 'chat', label: 'WhatsApp' },
		{ icon: 'facebook', label: 'Facebook' },
		{ icon: 'store', label: 'Branch 2' }
	].map((n, i) => {
		const a = ((-90 + i * 60) * Math.PI) / 180;
		return { ...n, x: 300 + R * Math.cos(a), y: 300 + R * Math.sin(a) };
	});

	const hardware = [
		{ icon: 'scan', label: 'Barcode scanners' },
		{ icon: 'printer', label: 'Thermal receipt printers' },
		{ icon: 'drawer', label: 'Cash drawers' },
		{ icon: 'label', label: 'Label & tag printers' },
		{ icon: 'scale', label: 'Weighing scales' },
		{ icon: 'card', label: 'Card & UPI terminals' }
	];

	// little state machine for the "offline → syncing → synced" demo pill
	const states = [
		{ key: 'offline', text: 'Offline · billing continues', sub: '14 sales saved on device' },
		{ key: 'syncing', text: 'Back online · syncing', sub: 'Pushing 14 sales to cloud…' },
		{ key: 'synced', text: 'All synced', sub: 'Stock updated on every channel' }
	];
	let si = $state(0);
	$effect(() => {
		const t = setInterval(() => (si = (si + 1) % states.length), 2800);
		return () => clearInterval(t);
	});
</script>

<section class="section" id="sync">
	<div class="container">
		<header class="section-head">
			<p class="eyebrow" use:reveal><span class="idx">03 /</span> Omnichannel inventory</p>
			<h2 use:reveal={{ delay: 80 }}>One stock count, <em>everywhere</em> you sell.</h2>
			<p class="lede" use:reveal={{ delay: 160 }}>
				Sell a piece at the counter and it is gone from Instagram the same second. Your stock
				count is the same on every channel, online or offline.
			</p>
		</header>

		<div class="grid">
			<div class="hub" use:reveal={{ y: 40 }}>
				<svg viewBox="0 0 600 600" aria-hidden="true">
					<circle cx="300" cy="300" r={R} class="orbit" />
					<circle cx="300" cy="300" r="130" class="orbit faint" />
					{#each nodes as n, i}
						<line x1="300" y1="300" x2={n.x} y2={n.y} class="spoke" />
						<line x1="300" y1="300" x2={n.x} y2={n.y} class="flow" style="animation-delay:{i * -0.45}s" />
					{/each}
				</svg>

				<div class="core">
					<span class="ring"></span>
					<strong>SymphoKart</strong>
					<small>Single source of truth</small>
				</div>

				{#each nodes as n}
					<div class="node" style:left="{(n.x / 600) * 100}%" style:top="{(n.y / 600) * 100}%">
						<span><Icon name={n.icon} size={18} /></span>
						<em>{n.label}</em>
					</div>
				{/each}
			</div>

			<div class="pos">
				<div class="status s-{states[si].key}" use:reveal>
					<span class="sicon">
						{#key si}
							<span in:fade={{ duration: 300 }}>
								<Icon name={si === 0 ? 'wifiOff' : si === 1 ? 'sync' : 'check'} size={18} />
							</span>
						{/key}
					</span>
					<div class="stext">
						{#key si}
							<div in:fly={{ y: 10, duration: 400 }}>
								<strong>{states[si].text}</strong>
								<small>{states[si].sub}</small>
							</div>
						{/key}
					</div>
				</div>

				<h3 use:reveal={{ delay: 60 }}>An offline-ready POS that never stops the queue.</h3>
				<p use:reveal={{ delay: 120 }}>
					When the internet drops, the counter keeps billing. Sales, returns and stock moves are
					stored on the device and synced the moment you're back online. Connect the hardware you
					already own.
				</p>

				<ul class="hw">
					{#each hardware as h, i}
						<li use:reveal={{ delay: 160 + i * 60, y: 14 }}>
							<span><Icon name={h.icon} size={18} /></span>
							{h.label}
						</li>
					{/each}
				</ul>
			</div>
		</div>
	</div>
</section>

<style>
	.grid {
		display: grid;
		grid-template-columns: 1.05fr 0.95fr;
		gap: clamp(2.5rem, 6vw, 6rem);
		align-items: center;
	}
	.hub {
		position: relative;
		aspect-ratio: 1;
		width: 100%;
		max-width: 36rem;
		margin-inline: auto;
	}
	svg {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		overflow: visible;
	}
	.orbit {
		fill: none;
		stroke: var(--color-border-strong);
		stroke-dasharray: 2 6;
		transform-origin: 300px 300px;
		animation: spin 60s linear infinite;
	}
	.orbit.faint {
		stroke: var(--color-border);
		animation-direction: reverse;
	}
	@keyframes spin {
		to {
			transform: rotate(360deg);
		}
	}
	.spoke {
		stroke: var(--color-border-strong);
		stroke-width: 1;
	}
	.flow {
		stroke: var(--color-primary);
		stroke-width: 2;
		stroke-linecap: round;
		stroke-dasharray: 10 205;
		animation: flow 2.6s linear infinite;
	}
	@keyframes flow {
		from {
			stroke-dashoffset: 215;
		}
		to {
			stroke-dashoffset: 0;
		}
	}
	.core {
		position: absolute;
		left: 50%;
		top: 50%;
		translate: -50% -50%;
		display: grid;
		place-items: center;
		align-content: center;
		width: 34%;
		aspect-ratio: 1;
		border-radius: 50%;
		background: var(--color-ink);
		color: #fff;
		text-align: center;
		box-shadow: var(--shadow-hero);
	}
	.core strong {
		font-family: var(--font-display);
		font-weight: 500;
		font-size: clamp(1rem, 2vw, 1.45rem);
		letter-spacing: -0.02em;
	}
	.core small {
		font-size: clamp(0.5rem, 0.9vw, 0.62rem);
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--color-primary-soft);
	}
	.ring {
		position: absolute;
		inset: -10px;
		border-radius: 50%;
		border: 1px solid var(--color-primary-soft);
		animation: ripple 2.8s var(--ease-out) infinite;
	}
	@keyframes ripple {
		from {
			transform: scale(0.95);
			opacity: 1;
		}
		to {
			transform: scale(1.35);
			opacity: 0;
		}
	}
	.node {
		position: absolute;
		translate: -50% -50%;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.4rem;
	}
	.node span {
		display: grid;
		place-items: center;
		width: 3.2rem;
		height: 3.2rem;
		background: #fff;
		border: 1px solid var(--color-border);
		color: var(--color-primary);
		box-shadow: var(--shadow-soft);
		transition:
			transform var(--duration-normal) var(--ease-out),
			background var(--duration-normal),
			color var(--duration-normal);
	}
	.node:hover span {
		transform: translateY(-4px);
		background: var(--color-primary);
		color: #fff;
	}
	.node em {
		font-style: normal;
		font-size: 0.68rem;
		font-weight: 600;
		white-space: nowrap;
		padding: 0.1rem 0.4rem;
		background: var(--color-page);
	}

	.status {
		display: inline-flex;
		align-items: center;
		gap: 0.85rem;
		min-width: 18.5rem;
		padding: 0.7rem 1.1rem 0.7rem 0.7rem;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-pill);
		background: #fff;
		box-shadow: var(--shadow-soft);
		margin-bottom: 2rem;
		transition: border-color 0.4s;
	}
	.sicon {
		display: grid;
		place-items: center;
		width: 2.4rem;
		height: 2.4rem;
		border-radius: 50%;
		transition: background 0.4s, color 0.4s;
	}
	.sicon > span,
	.stext > div {
		grid-area: 1 / 1;
	}
	.stext {
		display: grid;
	}
	.s-offline .sicon {
		background: var(--warm-100);
		color: #9a6b2f;
	}
	.s-syncing .sicon {
		background: var(--color-primary-faint);
		color: var(--color-primary);
	}
	.s-syncing .sicon :global(svg) {
		animation: spin 1.2s linear infinite;
	}
	.s-synced .sicon {
		background: var(--color-primary);
		color: #fff;
	}
	.status strong {
		display: block;
		font-size: 0.82rem;
		font-weight: 600;
	}
	.status small {
		font-size: 0.7rem;
		color: var(--color-text-muted);
	}
	.pos h3 {
		font-size: clamp(1.9rem, 3vw, 2.6rem);
		margin-bottom: 1rem;
	}
	.hw {
		display: grid;
		grid-template-columns: 1fr 1fr;
		margin-top: 2rem;
		border-top: 1px solid var(--color-border);
	}
	.hw li {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		padding: 0.9rem 0;
		border-bottom: 1px solid var(--color-border);
		font-size: 0.86rem;
		font-weight: 500;
	}
	.hw li:nth-child(odd) {
		padding-right: 1rem;
	}
	.hw span {
		display: grid;
		place-items: center;
		width: 2.3rem;
		height: 2.3rem;
		border: 1px solid var(--color-border);
		color: var(--color-primary);
		flex-shrink: 0;
	}

	@media (max-width: 960px) {
		.grid {
			grid-template-columns: 1fr;
		}
	}
	@media (max-width: 520px) {
		.node span {
			width: 2.5rem;
			height: 2.5rem;
		}
		.node em {
			font-size: 0.58rem;
		}
		.hw {
			grid-template-columns: 1fr;
		}
		.status {
			min-width: 0;
			width: 100%;
		}
	}
</style>
