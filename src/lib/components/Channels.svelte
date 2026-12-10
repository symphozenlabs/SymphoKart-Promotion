<script>
	import Icon from './Icon.svelte';
	import { reveal, countUp } from '#lib/actions/reveal.js';

	const channels = [
		{ icon: 'chat', label: 'WhatsApp' },
		{ icon: 'instagram', label: 'Instagram' },
		{ icon: 'globe', label: 'Web store' },
		{ icon: 'pos', label: 'Counter POS' },
		{ icon: 'facebook', label: 'Facebook Shop' },
		{ icon: 'google', label: 'Google Shopping' },
		{ icon: 'mail', label: 'Email' },
		{ icon: 'store', label: 'Multi-branch' }
	];

	const stats = [
		{ value: '∞', label: 'Customisable themes' },
		{ num: 8, suffix: '+', label: 'Sales channels, one inventory' },
		{ value: '24/7', label: 'Your bot is always on duty' },
		{ num: 0, label: 'Oversold items, thanks to live sync' }
	];
</script>

<section class="channels" id="channels">
	<div class="marquee" aria-label="Sell on every channel">
		<div class="track">
			{#each [0, 1] as dup}
				{#each channels as c}
					<span class="chip" aria-hidden={dup === 1}>
						<Icon name={c.icon} size={18} />
						{c.label}
					</span>
					<span class="sep" aria-hidden="true">✦</span>
				{/each}
			{/each}
		</div>
	</div>

	<div class="container stats">
		{#each stats as s, i}
			<div class="stat" use:reveal={{ delay: i * 90 }}>
				<strong>
					{#if s.num !== undefined}
						<span use:countUp={{ to: s.num, suffix: s.suffix ?? '' }}>{s.num}{s.suffix ?? ''}</span>
					{:else}
						{s.value}
					{/if}
				</strong>
				<span>{s.label}</span>
			</div>
		{/each}
	</div>
</section>

<style>
	.channels {
		border-bottom: 1px solid var(--color-border);
		background: var(--color-surface-soft);
	}
	.marquee {
		overflow: hidden;
		padding: 1.6rem 0;
		border-bottom: 1px solid var(--color-border);
		mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
	}
	.track {
		display: flex;
		align-items: center;
		gap: 2.5rem;
		width: max-content;
		animation: marquee 38s linear infinite;
	}
	.marquee:hover .track {
		animation-play-state: paused;
	}
	.chip {
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		font-family: var(--font-display);
		font-size: 1.5rem;
		letter-spacing: -0.02em;
		color: var(--color-text);
		white-space: nowrap;
	}
	.chip :global(svg) {
		color: var(--color-primary);
	}
	.sep {
		color: var(--color-primary-soft);
		font-size: 0.8rem;
	}
	.stats {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
	}
	.stat {
		padding: 2.4rem 1.5rem 2.4rem 0;
	}
	.stat + .stat {
		border-left: 1px solid var(--color-border);
		padding-left: 1.5rem;
	}
	.stat strong {
		display: block;
		font-family: var(--font-display);
		font-weight: 500;
		font-size: clamp(2.4rem, 4vw, 3.4rem);
		line-height: 1;
		letter-spacing: -0.03em;
		color: var(--color-ink);
	}
	.stat > span {
		display: block;
		margin-top: 0.6rem;
		font-size: 0.8rem;
		color: var(--color-text-muted);
	}
	@media (max-width: 800px) {
		.stats {
			grid-template-columns: 1fr 1fr;
		}
		.stat:nth-child(3) {
			border-left: 0;
			padding-left: 0;
		}
		.stat:nth-child(n + 3) {
			border-top: 1px solid var(--color-border);
		}
	}
</style>
