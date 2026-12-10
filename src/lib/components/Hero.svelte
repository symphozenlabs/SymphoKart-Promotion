<script>
	import AutopilotConsole from './AutopilotConsole.svelte';
	import Icon from './Icon.svelte';

	// Headline split into words so each can rise in on its own beat.
	const line = [
		{ w: 'Your' },
		{ w: 'ecommerce' },
		{ w: 'store,' },
		{ w: 'on' },
		{ w: 'autopilot.', em: true }
	];

	/** @type {HTMLElement | undefined} */
	let visual = $state();

	// gentle parallax tilt on the console mock-up following the pointer
	function tilt(/** @type {PointerEvent} */ e) {
		if (!visual || matchMedia('(pointer: coarse)').matches) return;
		const r = visual.getBoundingClientRect();
		const x = (e.clientX - r.left) / r.width - 0.5;
		const y = (e.clientY - r.top) / r.height - 0.5;
		visual.style.transform = `perspective(1400px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;
	}
	function untilt() {
		if (visual) visual.style.transform = '';
	}
</script>

<section class="hero" id="top">
	<div class="grid-bg" aria-hidden="true"></div>
	<div class="glow" aria-hidden="true"></div>

	<div class="container hero-grid">
		<div class="copy">
			<p class="eyebrow a" style="--d: 0ms">
				<span class="idx">SYMPHOKART</span> Commerce that runs itself
			</p>

			<h1>
				{#each line as { w, em }, i}
					<span class="word" style="--d: {120 + i * 70}ms">{#if em}<em>{w}</em>{:else}{w}{/if}</span>{' '}
				{/each}
			</h1>

			<p class="lede a" style="--d: 850ms">
				Orders confirmed, stock synced, products published and customers followed up,
				automatically. Across your website, counter POS, Instagram and WhatsApp. You step in
				only when you want to, from a dashboard or a quick chat.
			</p>

			<div class="ctas a" style="--d: 1000ms">
				<a class="button button-primary" href="#contact">Book a demo <Icon name="arrow" size={16} /></a>
				<a class="button button-secondary" href="#bot">See how it works</a>
			</div>

			<ul class="pills a" style="--d: 1150ms">
				<li><Icon name="check" size={14} stroke={2.2} /> Lifetime licence available</li>
				<li><Icon name="check" size={14} stroke={2.2} /> Works offline</li>
				<li><Icon name="check" size={14} stroke={2.2} /> CRM included</li>
			</ul>
		</div>

		<!-- svelte-ignore a11y_no_static_element_interactions -->
		<div class="visual a" style="--d: 500ms" onpointermove={tilt} onpointerleave={untilt}>
			<div class="tilt" bind:this={visual}>
				<AutopilotConsole />
			</div>

			<div class="float f1">
				<span class="fi"><Icon name="bell" size={16} /></span>
				<div><strong>Works while you sleep</strong><small>2:14 AM order handled</small></div>
			</div>
			<div class="float f2">
				<span class="fi"><Icon name="bolt" size={16} /></span>
				<div><strong>3.5 hours saved today</strong><small>by autopilot</small></div>
			</div>
		</div>
	</div>

	<a class="scroll-cue a" href="#channels" style="--d: 1400ms">
		<span class="line"></span> Scroll to explore
	</a>
</section>

<style>
	.hero {
		position: relative;
		min-height: calc(100dvh - var(--nav-h));
		display: flex;
		flex-direction: column;
		justify-content: center;
		/* vertical rhythm scales with viewport height so the hero fits short laptop screens */
		padding: clamp(1.75rem, 6vh, 6rem) 0 clamp(2.75rem, 7vh, 4.5rem);
		background: linear-gradient(180deg, var(--color-page), var(--color-page) 70%, var(--color-surface-soft));
		border-bottom: 1px solid var(--color-border);
		overflow: hidden;
	}
	.grid-bg {
		position: absolute;
		inset: 0;
		background-image:
			linear-gradient(var(--color-border) 1px, transparent 1px),
			linear-gradient(90deg, var(--color-border) 1px, transparent 1px);
		background-size: 72px 72px;
		mask-image: radial-gradient(ellipse 70% 60% at 70% 40%, #000 10%, transparent 75%);
		opacity: 0.55;
	}
	.glow {
		position: absolute;
		width: 46rem;
		height: 46rem;
		right: -10rem;
		top: -8rem;
		border-radius: 50%;
		background: radial-gradient(circle, #b8cea955, transparent 65%);
		filter: blur(20px);
		animation: drift 16s ease-in-out infinite alternate;
	}
	@keyframes drift {
		to {
			transform: translate3d(-6rem, 5rem, 0) scale(1.1);
		}
	}
	.hero-grid {
		position: relative;
		display: grid;
		grid-template-columns: 1.05fr 0.95fr;
		align-items: center;
		gap: clamp(2.5rem, 5vw, 5rem);
	}
	h1 {
		margin: clamp(0.8rem, 2.2vh, 1.5rem) 0 clamp(1rem, 2.6vh, 1.75rem);
		/* bounded by width AND height: never taller than the window allows */
		font-size: clamp(2.6rem, min(6vw, 9.2vh), 5.8rem);
	}
	.word {
		display: inline-block;
		animation: rise 1s var(--ease-out) both;
		animation-delay: var(--d);
	}
	.a {
		animation: fade-up 1s var(--ease-out) both;
		animation-delay: var(--d);
	}
	.ctas {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
		margin-top: clamp(1.25rem, 3.5vh, 2.25rem);
	}
	.pills {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem 1.4rem;
		margin-top: clamp(1rem, 3vh, 2rem);
		font-size: 0.78rem;
		color: var(--color-text-muted);
	}
	.pills li {
		display: flex;
		align-items: center;
		gap: 0.4rem;
	}
	.pills :global(svg) {
		color: var(--color-primary);
	}
	.visual {
		position: relative;
	}
	.tilt {
		transition: transform 0.6s var(--ease-out);
		will-change: transform;
	}
	.float {
		position: absolute;
		display: flex;
		align-items: center;
		gap: 0.7rem;
		padding: 0.75rem 1rem 0.75rem 0.75rem;
		background: #fff;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-card);
		box-shadow: var(--shadow-elevated);
		font-size: 0.74rem;
		animation: bob 6s ease-in-out infinite;
	}
	.float strong {
		display: block;
		font-weight: 600;
	}
	.float small {
		color: var(--color-text-muted);
		font-size: 0.66rem;
	}
	.fi {
		display: grid;
		place-items: center;
		width: 2.1rem;
		height: 2.1rem;
		background: var(--color-primary-faint);
		color: var(--color-primary);
	}
	.f1 {
		left: -3rem;
		top: 41%;
	}
	.f2 {
		right: -1.5rem;
		bottom: 12%;
		animation-delay: -3s;
	}
	@keyframes bob {
		0%,
		100% {
			transform: translateY(0);
		}
		50% {
			transform: translateY(-10px);
		}
	}
	.scroll-cue {
		position: absolute;
		left: 50%;
		bottom: 1.5rem;
		translate: -50% 0;
		display: flex;
		align-items: center;
		gap: 0.75rem;
		font-size: 0.62rem;
		letter-spacing: 0.18em;
		text-transform: uppercase;
		color: var(--color-text-faint);
	}
	.line {
		position: relative;
		width: 2.5rem;
		height: 1px;
		background: var(--color-border-strong);
		overflow: hidden;
	}
	.line::after {
		content: '';
		position: absolute;
		inset: 0;
		background: var(--color-primary);
		animation: scan 2.2s var(--ease-out) infinite;
	}
	@keyframes scan {
		from {
			transform: translateX(-100%);
		}
		to {
			transform: translateX(100%);
		}
	}

	@media (max-height: 720px) and (min-width: 961px) {
		.pills,
		.scroll-cue {
			display: none;
		}
	}
	@media (max-width: 1100px) {
		.f1 {
			left: -1rem;
		}
		.f2 {
			right: -0.5rem;
		}
	}
	@media (max-width: 960px) {
		.hero-grid {
			grid-template-columns: 1fr;
		}
		.visual {
			max-width: 32rem;
			width: 100%;
			margin-inline: auto;
		}
		.scroll-cue {
			display: none;
		}
	}
	@media (max-width: 560px) {
		.float {
			display: none;
		}
	}
</style>
