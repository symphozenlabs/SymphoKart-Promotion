<script>
	import { fly, fade } from 'svelte/transition';
	import { flip } from 'svelte/animate';
	import { cubicOut } from 'svelte/easing';
	import Icon from './Icon.svelte';

	/**
	 * Hero visual: a live "autopilot" console where automated store tasks stream
	 * in while metrics tick up. All figures are illustrative demo data.
	 */
	const pool = [
		{ icon: 'cart', text: 'Order #2041 confirmed, invoice sent', tag: 'Web store', amount: 1499 },
		{ icon: 'sync', text: 'Stock synced after a counter sale', tag: 'POS' },
		{ icon: 'instagram', text: '3 new products published', tag: 'Instagram' },
		{ icon: 'bell', text: 'Abandoned cart recovered', tag: 'WhatsApp', amount: 1850 },
		{ icon: 'truck', text: 'Shipping label printed for #2039', tag: 'Courier' },
		{ icon: 'tag', text: 'Reorder drafted for Indigo kurta', tag: 'Inventory' },
		{ icon: 'mail', text: 'Review requests sent to 12 buyers', tag: 'Email' },
		{ icon: 'cart', text: 'Order #2042 confirmed, invoice sent', tag: 'Instagram', amount: 2998 },
		{ icon: 'chart', text: 'Daily sales report delivered', tag: 'WhatsApp' }
	];

	let on = $state(true);
	let next = 4;
	let uid = 4;
	let feed = $state(pool.slice(0, 4).map((p, i) => ({ ...p, id: i })).reverse());
	let tasks = $state(127);
	let orders = $state(36);
	let revenue = $state(48200);

	$effect(() => {
		if (!on || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const t = setInterval(() => {
			const item = pool[next % pool.length];
			next++;
			feed = [{ ...item, id: uid++ }, ...feed].slice(0, 4);
			tasks++;
			if (item.amount) {
				orders++;
				revenue += item.amount;
			}
		}, 2300);
		return () => clearInterval(t);
	});

	const inr = (/** @type {number} */ n) => '₹' + (n / 1000).toFixed(1) + 'k';

	// sparkline: a gently rising day of sales
	const pts = [8, 14, 11, 19, 17, 26, 23, 31, 29, 38, 35, 44, 49];
	const W = 300;
	const H = 70;
	const path = pts
		.map((v, i) => `${i ? 'L' : 'M'}${((i / (pts.length - 1)) * W).toFixed(1)},${(H - (v / 52) * H).toFixed(1)}`)
		.join(' ');
	const area = `${path} L${W},${H} L0,${H} Z`;
	const last = { x: W, y: H - (pts[pts.length - 1] / 52) * H };
</script>

<div class="frame" class:paused={!on}>
	<div class="topbar">
		<span class="dots"><i></i><i></i><i></i></span>
		<span>SYMPHOKART · AUTOPILOT</span>
		<span class="status"><i></i>{on ? 'Running' : 'Paused'}</span>
	</div>

	<div class="body">
		<header>
			<div>
				<span class="label">TODAY'S STORE</span>
				<h3>{on ? 'Running on its own' : 'Waiting for you'}</h3>
			</div>
			<button
				class="toggle"
				class:on
				role="switch"
				aria-checked={on}
				aria-label="Toggle autopilot"
				onclick={() => (on = !on)}
			>
				<span class="knob"><Icon name="bolt" size={12} stroke={2} /></span>
				<em>{on ? 'Autopilot on' : 'Manual'}</em>
			</button>
		</header>

		<div class="metrics">
			<div>
				<span class="label">ORDERS HANDLED</span>
				<strong>{orders}</strong>
			</div>
			<div>
				<span class="label">TASKS AUTOMATED</span>
				<strong>{tasks}</strong>
			</div>
			<div>
				<span class="label">REVENUE</span>
				<strong>{inr(revenue)}</strong>
			</div>
		</div>

		<div class="chart">
			<svg viewBox="0 0 {W} {H}" preserveAspectRatio="none" aria-hidden="true">
				<defs>
					<linearGradient id="ap-fill" x1="0" y1="0" x2="0" y2="1">
						<stop offset="0" stop-color="#b8cea9" stop-opacity="0.28" />
						<stop offset="1" stop-color="#b8cea9" stop-opacity="0" />
					</linearGradient>
				</defs>
				<path class="area" d={area} />
				<path class="line" d={path} pathLength="1" />
			</svg>
			<span class="dot" style:left="{(last.x / W) * 100}%" style:top="{(last.y / H) * 100}%"></span>
		</div>

		<div class="feed-head">
			<span class="label">LIVE ACTIVITY</span>
			<span class="label">ALL CHANNELS</span>
		</div>
		<ul class="feed">
			{#each feed as f, i (f.id)}
				<li
					animate:flip={{ duration: 500, easing: cubicOut }}
					in:fly={{ y: -18, duration: 500, easing: cubicOut }}
					out:fade={{ duration: 200 }}
					class:fresh={i === 0 && on}
				>
					<span class="fi"><Icon name={f.icon} size={15} /></span>
					<span class="ft">
						{f.text}{#if f.amount}&nbsp;<b>· ₹{f.amount.toLocaleString('en-IN')}</b>{/if}
					</span>
					<span class="tag">{f.tag}</span>
				</li>
			{/each}
		</ul>
	</div>

	<div class="caption">
		<span>WEB · POS · INSTAGRAM · WHATSAPP</span>
		<span><Icon name="check" size={11} stroke={2.4} /> ALL SYSTEMS SYNCED</span>
	</div>
</div>

<style>
	.frame {
		position: relative;
		display: flex;
		flex-direction: column;
		background: var(--color-ink);
		color: #fff;
		border: 1px solid #ffffff1f;
		border-radius: var(--radius-card);
		box-shadow: var(--shadow-hero);
		overflow: hidden;
	}
	.frame::after {
		content: '';
		position: absolute;
		inset: 0;
		pointer-events: none;
		background: linear-gradient(110deg, transparent 48%, #ffffff08 50%, transparent 52%) 0 0 / 220% 100%;
		animation: sheen 8s ease-in-out infinite;
	}
	.topbar {
		display: grid;
		grid-template-columns: auto 1fr auto;
		align-items: center;
		gap: 1rem;
		height: 2.8rem;
		padding: 0 1rem;
		border-bottom: 1px solid #ffffff1a;
		font-size: 0.55rem;
		letter-spacing: 0.14em;
		color: #ffffff7a;
	}
	.dots {
		display: flex;
		gap: 0.3rem;
	}
	.dots i {
		width: 0.38rem;
		height: 0.38rem;
		border-radius: 50%;
		background: #ffffff38;
	}
	.dots i:first-child {
		background: var(--color-primary-soft);
	}
	.status {
		display: flex;
		align-items: center;
		gap: 0.45rem;
		letter-spacing: 0.06em;
	}
	.status i {
		width: 0.42rem;
		height: 0.42rem;
		border-radius: 50%;
		background: var(--color-primary-soft);
		animation: pulse 2.4s ease-in-out infinite;
	}
	.paused .status i {
		background: #e0b469;
		animation: none;
	}
	.body {
		padding: 1.4rem 1.5rem 1rem;
	}
	.label {
		display: block;
		font-size: 0.52rem;
		letter-spacing: 0.14em;
		color: #ffffff5c;
	}
	header {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		gap: 1rem;
	}
	h3 {
		margin-top: 0.45rem;
		font-family: var(--font-body);
		font-size: 1.12rem;
		font-weight: 560;
		letter-spacing: -0.02em;
		line-height: 1.3;
	}
	.toggle {
		position: relative;
		display: flex;
		align-items: center;
		gap: 0.55rem;
		padding: 0.3rem 0.8rem 0.3rem 0.3rem;
		border: 1px solid #ffffff26;
		border-radius: var(--radius-pill);
		font-size: 0.62rem;
		font-weight: 600;
		letter-spacing: 0.04em;
		color: #ffffffb3;
		transition:
			border-color var(--duration-normal),
			background var(--duration-normal);
	}
	.toggle:hover {
		border-color: #ffffff4d;
	}
	.toggle.on {
		background: #5a8a4526;
		border-color: #5a8a4599;
		color: var(--color-primary-soft);
	}
	.toggle em {
		font-style: normal;
	}
	.knob {
		display: grid;
		place-items: center;
		width: 1.45rem;
		height: 1.45rem;
		border-radius: 50%;
		background: #ffffff26;
		color: #fff;
		transition: background var(--duration-normal);
	}
	.on .knob {
		background: var(--color-primary);
		box-shadow: 0 0 0 0 #5a8a4580;
		animation: glow 2.2s ease-out infinite;
	}
	@keyframes glow {
		0% {
			box-shadow: 0 0 0 0 #5a8a4599;
		}
		100% {
			box-shadow: 0 0 0 9px #5a8a4500;
		}
	}
	.metrics {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		margin: 1.3rem 0 0.9rem;
		border-block: 1px solid #ffffff1a;
	}
	.metrics > div {
		padding: 0.9rem 0.9rem 0.9rem 0;
	}
	.metrics > div + div {
		padding-left: 0.9rem;
		border-left: 1px solid #ffffff1a;
	}
	.metrics strong {
		display: block;
		margin-top: 0.5rem;
		font-family: var(--font-display);
		font-size: 1.7rem;
		font-weight: 500;
		line-height: 1;
		font-variant-numeric: tabular-nums;
	}
	.chart {
		position: relative;
		height: 4.2rem;
	}
	.chart svg {
		width: 100%;
		height: 100%;
		overflow: visible;
	}
	.area {
		fill: url(#ap-fill);
		animation: fade-in 1.2s 1.4s both;
	}
	.line {
		fill: none;
		stroke: var(--color-primary-soft);
		stroke-width: 1.6px;
		vector-effect: non-scaling-stroke;
		stroke-dasharray: 1;
		stroke-dashoffset: 1;
		animation: draw 1.8s 0.6s var(--ease-out) forwards;
	}
	@keyframes draw {
		to {
			stroke-dashoffset: 0;
		}
	}
	@keyframes fade-in {
		from {
			opacity: 0;
		}
	}
	.dot {
		position: absolute;
		width: 0.5rem;
		height: 0.5rem;
		translate: -50% -50%;
		border-radius: 50%;
		background: var(--color-primary-soft);
		animation:
			fade-in 0.4s 2.3s both,
			pulse 2.4s 2.3s ease-in-out infinite;
	}
	.feed-head {
		display: flex;
		justify-content: space-between;
		margin: 1rem 0 0.5rem;
	}
	.feed {
		display: grid;
		gap: 0.4rem;
		min-height: 12.4rem;
	}
	.feed li {
		display: grid;
		grid-template-columns: 1.9rem 1fr auto;
		align-items: center;
		gap: 0.7rem;
		padding: 0.5rem 0.6rem;
		border: 1px solid #ffffff12;
		background: #ffffff06;
		font-size: 0.74rem;
		transition:
			background 1.2s,
			border-color 1.2s;
	}
	.feed li.fresh {
		background: #5a8a4522;
		border-color: #5a8a4566;
	}
	.fi {
		display: grid;
		place-items: center;
		width: 1.9rem;
		height: 1.9rem;
		background: #ffffff0f;
		color: var(--color-primary-soft);
	}
	.ft {
		min-width: 0;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		color: #ffffffd9;
	}
	.ft b {
		font-weight: 600;
		color: var(--color-primary-soft);
	}
	.tag {
		font-size: 0.56rem;
		letter-spacing: 0.06em;
		padding: 0.15rem 0.45rem;
		border: 1px solid #ffffff1f;
		border-radius: var(--radius-pill);
		color: #ffffff8c;
		white-space: nowrap;
	}
	.paused .feed {
		opacity: 0.55;
		transition: opacity 0.4s;
	}
	.caption {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 1rem;
		height: 2.8rem;
		padding: 0 1.25rem;
		border-top: 1px solid #ffffff1a;
		font-size: 0.5rem;
		letter-spacing: 0.12em;
		color: #ffffff59;
	}
	.caption span:last-child {
		display: flex;
		align-items: center;
		gap: 0.35rem;
		color: var(--color-primary-soft);
	}
	/* compact console on short (laptop-height) desktop screens */
	@media (max-height: 900px) and (min-width: 961px) {
		.body {
			padding: 1.1rem 1.4rem 0.8rem;
		}
		.metrics {
			margin: 1rem 0 0.6rem;
		}
		.metrics > div {
			padding-block: 0.7rem;
		}
		.metrics strong {
			font-size: 1.45rem;
		}
		.chart {
			height: 3rem;
		}
		.feed-head {
			margin: 0.7rem 0 0.4rem;
		}
		.feed {
			min-height: 0;
		}
		.feed li {
			padding-block: 0.38rem;
		}
		.feed li:nth-child(n + 4) {
			display: none;
		}
	}
	@media (max-height: 720px) and (min-width: 961px) {
		.chart,
		.caption {
			display: none;
		}
		.feed li:nth-child(n + 3) {
			display: none;
		}
	}
	@media (max-width: 520px) {
		.body {
			padding: 1.1rem 1rem 0.8rem;
		}
		.metrics strong {
			font-size: 1.35rem;
		}
		.tag {
			display: none;
		}
		.caption span:first-child {
			display: none;
		}
	}
</style>
