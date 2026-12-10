<script>
	import { fly } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import Icon from './Icon.svelte';
	import { reveal } from '#lib/actions/reveal.js';

	const themes = [
		{ name: 'Atelier', bg: '#f6f1ea', fg: '#2b2520', accent: '#a0522d', card: '#ebe2d6', font: "'Playfair Display', serif", tag: 'Fashion & apparel' },
		{ name: 'Verdant', bg: '#f5f8f3', fg: '#1f2a1b', accent: '#5a8a45', card: '#e3ecdc', font: "'Inter', sans-serif", tag: 'Organic & wellness' },
		{ name: 'Noir', bg: '#141414', fg: '#f2f2f2', accent: '#d4af37', card: '#242424', font: "'Playfair Display', serif", tag: 'Jewellery & luxury' },
		{ name: 'Bazaar', bg: '#fff6e8', fg: '#3a1d0e', accent: '#e2552b', card: '#ffe4c2', font: "'Inter', sans-serif", tag: 'Food & spices' },
		{ name: 'Nordic', bg: '#eef2f5', fg: '#1b2733', accent: '#3d6e9e', card: '#dbe4ec', font: "'Inter', sans-serif", tag: 'Electronics & home' },
		{ name: 'Bloom', bg: '#fdf0f3', fg: '#3b1d27', accent: '#c2456b', card: '#f8dbe3', font: "'Playfair Display', serif", tag: 'Beauty & gifting' }
	];

	let ti = $state(0);
	let paused = $state(false);
	const t = $derived(themes[ti]);

	$effect(() => {
		if (paused) return;
		const id = setInterval(() => (ti = (ti + 1) % themes.length), 3200);
		return () => clearInterval(id);
	});

	const products = ['Linen shirt', 'Silk stole', 'Tote bag', 'Clay vase'];
</script>

<section class="section soft" id="themes">
	<div class="container grid">
		<div class="copy">
			<p class="eyebrow" use:reveal><span class="idx">04 /</span> Unlimited themes</p>
			<h2 use:reveal={{ delay: 80 }}>A store that looks like <em>your</em> brand.</h2>
			<p class="lede" use:reveal={{ delay: 160 }}>
				Pick from a growing theme library or build your own, then change fonts, colours, layouts
				and sections visually. Change it for a festival sale and change it back afterwards, at no
				extra cost.
			</p>

			<!-- svelte-ignore a11y_no_static_element_interactions -->
			<div
				class="picker"
				use:reveal={{ delay: 220 }}
				onmouseenter={() => (paused = true)}
				onmouseleave={() => (paused = false)}
			>
				{#each themes as th, i}
					<button class:on={ti === i} onclick={() => (ti = i)} aria-label="Preview {th.name} theme">
						<span class="sw" style:background={th.bg}><i style:background={th.accent}></i></span>
						<span class="tn">{th.name}</span>
						<span class="tt">{th.tag}</span>
					</button>
				{/each}
			</div>
		</div>

		<div class="preview-wrap" use:reveal={{ y: 40 }}>
			<div
				class="preview"
				style:--bg={t.bg}
				style:--fg={t.fg}
				style:--ac={t.accent}
				style:--cd={t.card}
				style:--ft={t.font}
			>
				<div class="browser">
					<span class="dots"><i></i><i></i><i></i></span>
					<span class="url">{t.name.toLowerCase()}-store.in</span>
				</div>
				<div class="store">
					<div class="snav">
						<b>{t.name}</b>
						<span>Shop</span><span>New</span><span>Sale</span>
						<i><Icon name="cart" size={14} /></i>
					</div>
					{#key ti}
						<div class="banner" in:fly={{ y: 16, duration: 600, easing: cubicOut }}>
							<small>New season</small>
							<strong>Made slowly,<br />made to last.</strong>
							<span class="sbtn">Shop the edit</span>
						</div>
					{/key}
					<div class="prods">
						{#each products as p, i}
							<div class="prod" style="transition-delay:{i * 60}ms">
								<span class="img"></span>
								<em>{p}</em>
								<b>₹{(1299 + i * 450).toLocaleString('en-IN')}</b>
							</div>
						{/each}
					</div>
				</div>
			</div>
		</div>
	</div>
</section>

<style>
	.soft {
		background: var(--color-surface-soft);
		border-block: 1px solid var(--color-border);
	}
	.grid {
		display: grid;
		grid-template-columns: 0.9fr 1.1fr;
		gap: clamp(2.5rem, 6vw, 6rem);
		align-items: center;
	}
	.copy h2 {
		margin: 1.2rem 0 1.4rem;
	}
	.picker {
		margin-top: 2.5rem;
		border-top: 1px solid var(--color-border);
	}
	.picker button {
		display: grid;
		grid-template-columns: 2rem 1fr auto;
		align-items: center;
		gap: 1rem;
		width: 100%;
		padding: 0.8rem 0.5rem;
		border-bottom: 1px solid var(--color-border);
		text-align: left;
		transition:
			background var(--duration-normal),
			padding var(--duration-slow) var(--ease-out);
	}
	.picker button:hover {
		background: #fff;
	}
	.picker button.on {
		padding-left: 1rem;
		background: #fff;
	}
	.sw {
		position: relative;
		width: 2rem;
		height: 2rem;
		border: 1px solid var(--color-border-strong);
	}
	.sw i {
		position: absolute;
		right: -4px;
		bottom: -4px;
		width: 0.9rem;
		height: 0.9rem;
		border-radius: 50%;
		border: 2px solid #fff;
	}
	.tn {
		font-weight: 600;
		font-size: 0.92rem;
	}
	.tt {
		font-size: 0.72rem;
		color: var(--color-text-faint);
	}
	.on .tn {
		color: var(--color-primary);
	}

	.preview {
		--t: 0.7s var(--ease-out);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-card);
		overflow: hidden;
		box-shadow: var(--shadow-hero);
		background: var(--bg);
		color: var(--fg);
		transition:
			background var(--t),
			color var(--t);
	}
	.browser {
		display: flex;
		align-items: center;
		gap: 1rem;
		height: 2.4rem;
		padding: 0 0.9rem;
		background: #fff;
		border-bottom: 1px solid var(--color-border);
	}
	.dots {
		display: flex;
		gap: 0.3rem;
	}
	.dots i {
		width: 0.42rem;
		height: 0.42rem;
		border-radius: 50%;
		background: var(--color-border-strong);
	}
	.url {
		flex: 1;
		max-width: 16rem;
		margin-inline: auto;
		padding: 0.2rem 0.8rem;
		border-radius: var(--radius-pill);
		background: var(--color-surface-soft);
		font-size: 0.62rem;
		text-align: center;
		color: var(--color-text-muted);
	}
	.store {
		padding: 1.2rem 1.4rem 1.6rem;
	}
	.snav {
		display: flex;
		align-items: center;
		gap: 1.2rem;
		font-size: 0.68rem;
		padding-bottom: 1rem;
		border-bottom: 1px solid color-mix(in srgb, var(--fg), transparent 88%);
	}
	.snav b {
		font-family: var(--ft);
		font-size: 1.1rem;
		margin-right: auto;
		letter-spacing: -0.02em;
	}
	.snav i {
		color: var(--ac);
		transition: color var(--t);
	}
	.banner {
		display: grid;
		gap: 0.6rem;
		justify-items: start;
		margin: 1.2rem 0;
		padding: 2rem 1.6rem;
		min-height: 12rem;
		background:
			radial-gradient(circle at 85% 30%, color-mix(in srgb, var(--ac), transparent 70%), transparent 45%),
			var(--cd);
		transition: background var(--t);
	}
	.banner small {
		font-size: 0.58rem;
		letter-spacing: 0.18em;
		text-transform: uppercase;
		color: var(--ac);
	}
	.banner strong {
		font-family: var(--ft);
		font-weight: 500;
		font-size: clamp(1.4rem, 2.6vw, 2.1rem);
		line-height: 1.08;
		letter-spacing: -0.03em;
	}
	.sbtn {
		margin-top: 0.4rem;
		padding: 0.5rem 0.9rem;
		font-size: 0.65rem;
		font-weight: 600;
		background: var(--ac);
		color: #fff;
	}
	.prods {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 0.7rem;
	}
	.prod {
		display: grid;
		gap: 0.25rem;
		font-size: 0.62rem;
	}
	.img {
		aspect-ratio: 3 / 4;
		background: linear-gradient(160deg, var(--cd), color-mix(in srgb, var(--ac), var(--cd) 75%));
		transition: background var(--t);
	}
	.prod em {
		font-style: normal;
		opacity: 0.8;
	}
	.prod b {
		font-weight: 600;
	}

	@media (max-width: 960px) {
		.grid {
			grid-template-columns: 1fr;
		}
		.preview-wrap {
			order: -1;
		}
	}
	@media (max-width: 520px) {
		.prods {
			grid-template-columns: repeat(2, 1fr);
		}
		.tt {
			display: none;
		}
	}
</style>
