<script>
	import { fly, fade, scale } from 'svelte/transition';
	import { cubicOut, backOut } from 'svelte/easing';
	import Icon from './Icon.svelte';

	/**
	 * A scripted, looping store-owner ↔ bot conversation.
	 * Numbers are illustrative demo data for the mock-up only.
	 */
	const script = [
		{ from: 'me', text: 'New product 📸 Handloom linen shirt, ₹1,499, 24 in stock', photo: true },
		{
			from: 'bot',
			text: 'Listing drafted: title, description, sizes S–XL and SEO tags are ready. Publish to your web store and Instagram?'
		},
		{ from: 'me', text: 'Yes, both 👍' },
		{ from: 'bot', card: true },
		{ from: 'me', text: 'How did we do today?' },
		{
			from: 'bot',
			text: '₹48,200 from 37 orders. Counter POS 21 · Web 12 · Instagram 4. Indigo kurta is running low, with 3 left. Reorder?'
		}
	];

	/** @type {Array<any>} */
	let shown = $state([]);
	let typing = $state(false);
	/** @type {HTMLElement | undefined} */
	let body = $state();

	const wait = (/** @type {number} */ ms) => new Promise((r) => setTimeout(r, ms));

	$effect(() => {
		let alive = true;
		const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

		(async () => {
			if (reduce) {
				shown = script.map((m, id) => ({ ...m, id }));
				return;
			}
			while (alive) {
				shown = [];
				await wait(700);
				for (let i = 0; i < script.length && alive; i++) {
					const m = script[i];
					if (m.from === 'bot') {
						typing = true;
						await wait(1300);
						typing = false;
					} else {
						await wait(900);
					}
					if (!alive) return;
					shown = [...shown, { ...m, id: i }];
					await wait(m.card ? 1900 : 1100);
				}
				await wait(3800);
			}
		})();

		return () => (alive = false);
	});

	// keep the latest message in view
	$effect(() => {
		shown.length;
		typing;
		body?.scrollTo({ top: body.scrollHeight, behavior: 'smooth' });
	});
</script>

<div class="frame">
	<div class="topbar">
		<span class="dots"><i></i><i></i><i></i></span>
		<span class="title">SYMPHOKART · STORE BOT</span>
		<span class="status"><i></i>Live</span>
	</div>

	<div class="chat-head">
		<span class="avatar"><Icon name="sparkle" size={18} /></span>
		<div>
			<strong>Kart Assistant</strong>
			<small>{typing ? 'typing…' : 'online · runs your store'}</small>
		</div>
	</div>

	<div class="body" bind:this={body}>
		{#each shown as m (m.id)}
			<div
				class="msg {m.from}"
				in:fly={{ y: 16, x: m.from === 'me' ? 12 : -12, duration: 450, easing: cubicOut }}
				out:fade={{ duration: 200 }}
			>
				{#if m.card}
					<div class="product" in:scale={{ start: 0.92, duration: 500, easing: backOut }}>
						<div class="ph">
							<span class="shirt"></span>
						</div>
						<div class="pinfo">
							<strong>Handloom linen shirt</strong>
							<span>₹1,499 · 24 in stock</span>
							<div class="chips">
								<em><Icon name="globe" size={11} /> Web store</em>
								<em><Icon name="instagram" size={11} /> Instagram</em>
							</div>
						</div>
						<span class="ok"><Icon name="check" size={14} stroke={2.4} /> Published on 2 channels</span>
					</div>
				{:else}
					{#if m.photo}
						<div class="thumb"><Icon name="camera" size={16} /> 3 photos</div>
					{/if}
					<p>{m.text}</p>
				{/if}
			</div>
		{/each}

		{#if typing}
			<div class="msg bot typing" in:fade={{ duration: 150 }} out:fade={{ duration: 100 }}>
				<span></span><span></span><span></span>
			</div>
		{/if}
	</div>

	<div class="composer">
		<span>Message your store…</span>
		<button aria-label="Send" tabindex="-1"><Icon name="send" size={15} /></button>
	</div>
</div>

<style>
	.frame {
		position: relative;
		background: var(--color-ink);
		color: #fff;
		border: 1px solid #ffffff1f;
		box-shadow: var(--shadow-hero);
		overflow: hidden;
		border-radius: var(--radius-card);
		display: flex;
		flex-direction: column;
		height: 34rem;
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
	.chat-head {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		padding: 0.9rem 1.1rem;
		border-bottom: 1px solid #ffffff12;
		background: #ffffff05;
	}
	.avatar {
		display: grid;
		place-items: center;
		width: 2.2rem;
		height: 2.2rem;
		border-radius: 50%;
		background: var(--color-primary);
	}
	.chat-head strong {
		display: block;
		font-size: 0.82rem;
		font-weight: 600;
	}
	.chat-head small {
		font-size: 0.66rem;
		color: var(--color-primary-soft);
	}
	.body {
		flex: 1;
		overflow-y: auto;
		scrollbar-width: none;
		padding: 1.1rem;
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
		background:
			radial-gradient(circle at 20% 10%, #5a8a4514, transparent 45%),
			radial-gradient(circle at 90% 90%, #b8cea90d, transparent 40%);
	}
	.msg {
		max-width: 82%;
		padding: 0.6rem 0.8rem;
		font-size: 0.78rem;
		line-height: 1.45;
		border-radius: 0.7rem;
	}
	.msg p {
		color: inherit;
	}
	.msg.me {
		align-self: flex-end;
		background: var(--color-primary);
		border-bottom-right-radius: 0.15rem;
	}
	.msg.bot {
		align-self: flex-start;
		background: #ffffff10;
		border: 1px solid #ffffff14;
		border-bottom-left-radius: 0.15rem;
		color: #ffffffe0;
	}
	.thumb {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		margin-bottom: 0.45rem;
		padding: 0.55rem 0.6rem;
		border-radius: 0.4rem;
		background: #ffffff26;
		font-size: 0.68rem;
	}
	.typing {
		display: flex;
		gap: 0.25rem;
		padding: 0.75rem 0.9rem;
	}
	.typing span {
		width: 0.38rem;
		height: 0.38rem;
		border-radius: 50%;
		background: #ffffffa0;
		animation: bounce 1.1s infinite ease-in-out;
	}
	.typing span:nth-child(2) {
		animation-delay: 0.15s;
	}
	.typing span:nth-child(3) {
		animation-delay: 0.3s;
	}
	@keyframes bounce {
		0%,
		80%,
		100% {
			transform: translateY(0);
			opacity: 0.4;
		}
		40% {
			transform: translateY(-4px);
			opacity: 1;
		}
	}
	.product {
		display: grid;
		grid-template-columns: 3.6rem 1fr;
		gap: 0.7rem;
		min-width: 15rem;
	}
	.ph {
		display: grid;
		place-items: center;
		aspect-ratio: 1;
		border-radius: 0.35rem;
		background: linear-gradient(160deg, var(--warm-100), #e4dccb);
	}
	.shirt {
		width: 1.7rem;
		height: 1.9rem;
		background: #5d7b8f;
		clip-path: polygon(30% 0, 70% 0, 100% 18%, 88% 38%, 80% 32%, 80% 100%, 20% 100%, 20% 32%, 12% 38%, 0 18%);
	}
	.pinfo strong {
		display: block;
		font-size: 0.78rem;
		font-weight: 600;
	}
	.pinfo span {
		font-size: 0.68rem;
		color: #ffffff8a;
	}
	.chips {
		display: flex;
		gap: 0.3rem;
		margin-top: 0.4rem;
		flex-wrap: wrap;
	}
	.chips em {
		display: inline-flex;
		align-items: center;
		gap: 0.25rem;
		font-style: normal;
		font-size: 0.58rem;
		padding: 0.15rem 0.4rem;
		border: 1px solid #ffffff26;
		border-radius: var(--radius-pill);
	}
	.ok {
		grid-column: 1 / -1;
		display: flex;
		align-items: center;
		gap: 0.4rem;
		padding-top: 0.55rem;
		border-top: 1px solid #ffffff14;
		font-size: 0.68rem;
		color: var(--color-primary-soft);
	}
	.composer {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin: 0.75rem;
		padding: 0.4rem 0.4rem 0.4rem 1rem;
		border: 1px solid #ffffff1f;
		border-radius: var(--radius-pill);
		font-size: 0.74rem;
		color: #ffffff59;
	}
	.composer button {
		display: grid;
		place-items: center;
		width: 2rem;
		height: 2rem;
		border-radius: 50%;
		background: var(--color-primary);
		color: #fff;
		cursor: default;
	}
	@media (max-width: 700px) {
		.frame {
			height: 30rem;
		}
	}
</style>
