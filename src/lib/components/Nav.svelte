<script>
	import { fly, fade } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import Logo from './Logo.svelte';
	import Icon from './Icon.svelte';

	const links = [
		{ href: '#features', label: 'Features' },
		{ href: '#bot', label: 'The Bot' },
		{ href: '#sync', label: 'POS & Sync' },
		{ href: '#themes', label: 'Themes' },
		{ href: '#pricing', label: 'Pricing' },
		{ href: '#faq', label: 'FAQ' }
	];

	let scrolled = $state(false);
	let progress = $state(0);
	let open = $state(false);
	let active = $state('');

	$effect(() => {
		const onScroll = () => {
			const max = document.documentElement.scrollHeight - innerHeight;
			scrolled = scrollY > 12;
			progress = max > 0 ? scrollY / max : 0;
		};
		onScroll();
		addEventListener('scroll', onScroll, { passive: true });

		// highlight the nav link for the section currently in view
		const io = new IntersectionObserver(
			(entries) => {
				for (const e of entries) if (e.isIntersecting) active = '#' + e.target.id;
			},
			{ rootMargin: '-45% 0px -50% 0px' }
		);
		for (const l of links) {
			const el = document.querySelector(l.href);
			if (el) io.observe(el);
		}

		return () => {
			removeEventListener('scroll', onScroll);
			io.disconnect();
		};
	});

	$effect(() => {
		document.body.style.overflow = open ? 'hidden' : '';
	});
</script>

<header class="site-header" class:scrolled class:open>
	<div class="bar" style:transform="scaleX({progress})"></div>
	<nav class="container inner" aria-label="Primary">
		<a href="#top" aria-label="SymphoKart home" onclick={() => (open = false)}><Logo height={46} /></a>

		<ul class="links">
			{#each links as l}
				<li><a href={l.href} class:active={active === l.href}>{l.label}</a></li>
			{/each}
		</ul>

		<div class="actions">
			<a class="button button-primary cta" href="#contact">Book a demo <Icon name="arrow" size={16} /></a>
			<button
				class="burger"
				aria-label={open ? 'Close menu' : 'Open menu'}
				aria-expanded={open}
				onclick={() => (open = !open)}
			>
				<span></span><span></span>
			</button>
		</div>
	</nav>

	{#if open}
		<div class="sheet" transition:fade={{ duration: 200 }}>
			<ul class="container">
				{#each links as l, i}
					<li in:fly={{ y: 24, delay: 60 + i * 45, duration: 500, easing: cubicOut }}>
						<a href={l.href} onclick={() => (open = false)}>
							<span>0{i + 1}</span>{l.label}
						</a>
					</li>
				{/each}
				<li in:fly={{ y: 24, delay: 360, duration: 500, easing: cubicOut }}>
					<a class="button button-primary" href="#contact" onclick={() => (open = false)}>Book a demo</a>
				</li>
			</ul>
		</div>
	{/if}
</header>

<style>
	.site-header {
		position: sticky;
		top: 0;
		z-index: 50;
		background: color-mix(in srgb, var(--color-page), transparent 15%);
		backdrop-filter: blur(18px);
		-webkit-backdrop-filter: blur(18px);
		border-bottom: 1px solid transparent;
		transition:
			background var(--duration-normal),
			border-color var(--duration-normal),
			box-shadow var(--duration-normal);
	}
	.site-header.scrolled,
	.site-header.open {
		background: color-mix(in srgb, var(--color-page), transparent 3%);
		border-color: var(--color-border);
		box-shadow: 0 8px 30px #18191609;
	}
	.bar {
		position: absolute;
		left: 0;
		right: 0;
		bottom: -1px;
		height: 2px;
		background: var(--color-primary);
		transform-origin: 0 50%;
	}
	.inner {
		height: var(--nav-h);
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 2rem;
	}
	.links {
		display: flex;
		gap: 2rem;
		font-size: 0.82rem;
		font-weight: 500;
	}
	.links a {
		position: relative;
		color: var(--color-text-muted);
		transition: color var(--duration-normal);
	}
	.links a::after {
		content: '';
		position: absolute;
		left: 0;
		right: 0;
		bottom: -0.35rem;
		height: 1px;
		background: var(--color-primary);
		transform: scaleX(0);
		transform-origin: right;
		transition: transform 0.4s var(--ease-out);
	}
	.links a:hover,
	.links a.active {
		color: var(--color-text);
	}
	.links a:hover::after,
	.links a.active::after {
		transform: scaleX(1);
		transform-origin: left;
	}
	.actions {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}
	.cta {
		min-height: 2.6rem;
		padding: 0.6rem 1.1rem;
		font-size: 0.78rem;
	}
	.burger {
		display: none;
		width: 2.6rem;
		height: 2.6rem;
		border: 1px solid var(--color-border);
		position: relative;
	}
	.burger span {
		position: absolute;
		left: 0.75rem;
		right: 0.75rem;
		height: 1.5px;
		background: var(--color-text);
		transition: transform 0.35s var(--ease-out);
	}
	.burger span:first-child {
		top: 1rem;
	}
	.burger span:last-child {
		top: 1.5rem;
	}
	.open .burger span:first-child {
		transform: translateY(0.25rem) rotate(45deg);
	}
	.open .burger span:last-child {
		transform: translateY(-0.25rem) rotate(-45deg);
	}
	.sheet {
		position: fixed;
		inset: var(--nav-h) 0 0;
		background: var(--color-page);
		padding-top: 2rem;
	}
	.sheet li {
		border-bottom: 1px solid var(--color-border);
	}
	.sheet li:last-child {
		border: 0;
		padding-top: 2rem;
	}
	.sheet a:not(.button) {
		display: flex;
		align-items: baseline;
		gap: 1rem;
		padding: 1.1rem 0;
		font-family: var(--font-display);
		font-size: 2rem;
		letter-spacing: -0.03em;
	}
	.sheet a span {
		font-family: var(--font-body);
		font-size: 0.6rem;
		color: var(--color-text-faint);
	}
	.sheet .button {
		width: 100%;
	}

	@media (max-width: 960px) {
		.links {
			display: none;
		}
		.burger {
			display: block;
		}
	}
	@media (max-width: 520px) {
		.cta {
			display: none;
		}
	}
</style>
