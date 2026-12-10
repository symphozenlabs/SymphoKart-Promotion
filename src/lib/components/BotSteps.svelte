<script>
	import { fly, fade } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import Icon from './Icon.svelte';
	import { reveal } from '#lib/actions/reveal.js';

	const steps = [
		{
			title: 'Snap and send',
			copy: 'Take a photo of the product and send it to your store bot with a price. That is the whole listing process.',
			you: '📸 Cotton saree, ₹2,450, 12 pcs',
			bot: 'Drafted. Title, description, colour variants and 8 search tags added. Want to review?',
			icon: 'camera'
		},
		{
			title: 'Confirm in one tap',
			copy: 'The bot drafts everything. Reply to edit any detail, or approve as it is.',
			you: 'Change price to ₹2,299 and approve',
			bot: 'Updated to ₹2,299 ✓ Approved and ready to go live.',
			icon: 'check'
		},
		{
			title: 'Publish everywhere at once',
			copy: 'The product appears on your web store, Instagram, Facebook and counter POS at the same moment, all drawing on the same stock.',
			you: 'Publish to all channels',
			bot: 'Live on Web · Instagram · Facebook · POS. Stock 12 shared across all.',
			icon: 'send'
		},
		{
			title: 'Run the day from chat',
			copy: 'Ask for sales, stock or pending orders and get the answer back in the chat. Approve refunds, send offers or restock without opening a laptop.',
			you: '/orders pending',
			bot: '5 pending: 3 ready to ship, 2 awaiting payment. Send payment reminders?',
			icon: 'bolt'
		}
	];

	const commands = [
		'/stock low',
		'/orders today',
		'/price Linen shirt 1299',
		'/broadcast Diwali sale',
		'/report weekly',
		'/refund #2033',
		'/coupon FESTIVE15',
		'/restock Indigo kurta 40',
		'/customers top 20',
		'/publish instagram'
	];

	let active = $state(0);
	/** @type {HTMLElement[]} */
	let stepEls = $state([]);

	$effect(() => {
		const io = new IntersectionObserver(
			(entries) => {
				for (const e of entries) {
					if (e.isIntersecting) active = Number(/** @type {HTMLElement} */ (e.target).dataset.i);
				}
			},
			{ rootMargin: '-48% 0px -48% 0px' }
		);
		stepEls.forEach((el) => el && io.observe(el));
		return () => io.disconnect();
	});
</script>

<section class="section dark" id="bot">
	<div class="container">
		<header class="section-head">
			<p class="eyebrow" use:reveal><span class="idx">02 /</span> The store bot</p>
			<h2 use:reveal={{ delay: 80 }}>If you can send a message, <em>you can run a store.</em></h2>
			<p class="lede" use:reveal={{ delay: 160 }}>
				No dashboards to learn and no laptop to carry. Everyday store tasks take a sentence. You
				only need the full admin when you want more detail.
			</p>
		</header>

		<div class="split">
			<ol class="steps">
				{#each steps as s, i}
					<li class="step" class:on={active === i} data-i={i} bind:this={stepEls[i]}>
						<span class="sn">0{i + 1}</span>
						<div>
							<h3>{s.title}</h3>
							<p>{s.copy}</p>
						</div>
					</li>
				{/each}
			</ol>

			<div class="stage">
				<div class="panel">
					<div class="ph">
						<span class="dots"><i></i><i></i><i></i></span>
						<span>STEP 0{active + 1} / 04</span>
						<span class="prog"><b style:width="{((active + 1) / steps.length) * 100}%"></b></span>
					</div>

					<div class="screen">
						{#key active}
							<div class="convo">
								<div class="big-icon" in:fly={{ y: 20, duration: 600, easing: cubicOut }}>
									<Icon name={steps[active].icon} size={30} />
								</div>
								<div class="bubble me" in:fly={{ x: 30, duration: 550, delay: 120, easing: cubicOut }}>
									{steps[active].you}
								</div>
								<div class="bubble bot" in:fly={{ x: -30, duration: 550, delay: 520, easing: cubicOut }}>
									<span class="who"><Icon name="sparkle" size={12} /> Kart Assistant</span>
									{steps[active].bot}
								</div>
							</div>
						{/key}
					</div>
				</div>
			</div>
		</div>
	</div>

	<div class="cmds" aria-label="Example bot commands">
		<div class="cmd-track">
			{#each [...commands, ...commands] as c, i}
				<code aria-hidden={i >= commands.length}>{c}</code>
			{/each}
		</div>
	</div>
</section>

<style>
	.split {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: clamp(2rem, 6vw, 6rem);
		align-items: start;
	}
	.steps {
		counter-reset: s;
	}
	.step {
		display: grid;
		grid-template-columns: 3rem 1fr;
		gap: 1rem;
		min-height: 62vh;
		align-content: center;
		border-top: 1px solid #ffffff1a;
		opacity: 0.32;
		transition: opacity 0.6s var(--ease-out);
	}
	.step:last-child {
		min-height: 50vh;
	}
	.step.on {
		opacity: 1;
	}
	.sn {
		font-size: 0.62rem;
		color: var(--color-primary-soft);
		padding-top: 0.6rem;
		font-variant-numeric: tabular-nums;
	}
	.step h3 {
		font-size: clamp(2rem, 3.4vw, 3rem);
		margin-bottom: 1rem;
		transition: transform 0.6s var(--ease-out);
		transform-origin: left;
	}
	.step:not(.on) h3 {
		transform: scale(0.94);
	}
	.step p {
		max-width: 28rem;
	}
	.stage {
		position: sticky;
		top: calc(var(--nav-h) + 6vh);
		height: calc(88vh - var(--nav-h));
		display: flex;
		align-items: center;
	}
	.panel {
		width: 100%;
		border: 1px solid #ffffff1f;
		background: #ffffff05;
		border-radius: var(--radius-card);
		overflow: hidden;
	}
	.ph {
		display: grid;
		grid-template-columns: auto 1fr 6rem;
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
	.prog {
		height: 2px;
		background: #ffffff1a;
	}
	.prog b {
		display: block;
		height: 100%;
		background: var(--color-primary-soft);
		transition: width 0.7s var(--ease-out);
	}
	.screen {
		display: grid;
		min-height: 24rem;
		padding: 2rem;
		background:
			radial-gradient(circle at 80% 0%, #5a8a4526, transparent 55%),
			radial-gradient(circle at 0% 100%, #b8cea914, transparent 50%);
	}
	.convo {
		grid-area: 1 / 1;
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
	}
	.big-icon {
		display: grid;
		place-items: center;
		width: 4rem;
		height: 4rem;
		margin-bottom: 1rem;
		background: var(--color-primary);
		color: #fff;
	}
	.bubble {
		max-width: 85%;
		padding: 0.8rem 1rem;
		font-size: 0.9rem;
		line-height: 1.5;
		border-radius: 0.8rem;
	}
	.me {
		align-self: flex-end;
		background: var(--color-primary);
		border-bottom-right-radius: 0.15rem;
		font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
		font-size: 0.82rem;
	}
	.bot {
		align-self: flex-start;
		background: #ffffff12;
		border: 1px solid #ffffff1a;
		border-bottom-left-radius: 0.15rem;
		color: #ffffffe6;
	}
	.who {
		display: flex;
		align-items: center;
		gap: 0.35rem;
		margin-bottom: 0.3rem;
		font-size: 0.62rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--color-primary-soft);
	}
	.cmds {
		margin-top: clamp(4rem, 8vw, 7rem);
		border-block: 1px solid #ffffff1a;
		padding: 1.2rem 0;
		overflow: hidden;
		mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
	}
	.cmd-track {
		display: flex;
		gap: 1rem;
		width: max-content;
		animation: marquee 40s linear infinite reverse;
	}
	code {
		padding: 0.5rem 0.9rem;
		border: 1px solid #ffffff1f;
		border-radius: var(--radius-pill);
		font-size: 0.8rem;
		color: var(--color-primary-soft);
		white-space: nowrap;
	}

	@media (max-width: 860px) {
		.split {
			grid-template-columns: 1fr;
		}
		.stage {
			position: sticky;
			top: var(--nav-h);
			height: auto;
			z-index: 2;
			order: -1;
			padding: 1rem 0;
			background: var(--color-ink);
		}
		.screen {
			min-height: 16rem;
			padding: 1.25rem;
		}
		.big-icon {
			display: none;
		}
		.step {
			min-height: 45vh;
		}
	}
</style>
