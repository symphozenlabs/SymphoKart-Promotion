<script>
	import { slide } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import { reveal } from '#lib/actions/reveal.js';

	const faqs = [
		{
			q: 'Do I really manage the whole store from WhatsApp?',
			a: 'Day-to-day work, yes: adding products, updating prices and stock, checking orders, getting sales reports and messaging customers. For deeper setup such as themes, tax rules and staff permissions you also get a full web admin. Both stay in sync.'
		},
		{
			q: 'What happens to my POS when the internet goes down?',
			a: 'Nothing changes for the customer at the counter. The POS keeps billing offline and stores every sale on the device. When the connection returns, everything syncs automatically and stock updates across your website and social channels.'
		},
		{
			q: 'Which hardware does the POS support?',
			a: 'Common USB and Bluetooth barcode scanners, thermal receipt printers, cash drawers, label printers and weighing scales. Card and UPI terminals can be connected too. Tell us your setup and we will confirm compatibility during the demo.'
		},
		{
			q: 'How does publishing to Instagram work?',
			a: 'Connect your Instagram business account once. Then any product you add, from the bot or the admin, can be posted to Instagram and tagged for shopping in the same step. Facebook and Google Shopping work the same way.'
		},
		{
			q: 'What is the difference between lifetime and pay as you go?',
			a: 'A lifetime licence is a single payment, and the platform is yours for good. Pay as you go is a monthly subscription that is easier to start with. Both include the full feature set, and you can move from monthly to lifetime later.'
		},
		{
			q: 'Can I move my existing store to SymphoKart?',
			a: 'Yes. We help you import products, customers and order history from spreadsheets or most popular store platforms. On lifetime plans, our team handles the migration for you.'
		}
	];

	let open = $state(0);
</script>

<section class="section soft" id="faq">
	<div class="container grid">
		<header>
			<p class="eyebrow" use:reveal><span class="idx">07 /</span> Questions</p>
			<h2 use:reveal={{ delay: 80 }}>Good questions, <em>straight answers.</em></h2>
			<p use:reveal={{ delay: 160 }}>
				Something not covered here? <a href="#contact">Talk to us</a>. We'd rather understand your
				store before recommending anything.
			</p>
		</header>

		<ul class="list">
			{#each faqs as f, i}
				<li class:on={open === i} use:reveal={{ delay: i * 60, y: 16 }}>
					<button aria-expanded={open === i} onclick={() => (open = open === i ? -1 : i)}>
						<span class="n">0{i + 1}</span>
						<span class="q">{f.q}</span>
						<span class="pm" aria-hidden="true"></span>
					</button>
					{#if open === i}
						<div class="a" transition:slide={{ duration: 450, easing: cubicOut }}>
							<p>{f.a}</p>
						</div>
					{/if}
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.soft {
		background: var(--color-surface-soft);
		border-top: 1px solid var(--color-border);
	}
	.grid {
		display: grid;
		grid-template-columns: 0.8fr 1.2fr;
		gap: clamp(2.5rem, 6vw, 6rem);
		align-items: start;
	}
	header {
		position: sticky;
		top: calc(var(--nav-h) + 2rem);
	}
	header h2 {
		margin: 1.2rem 0 1.4rem;
	}
	header a {
		color: var(--color-primary);
		text-decoration: underline;
		text-underline-offset: 3px;
	}
	.list {
		border-top: 1px solid var(--color-border-strong);
	}
	li {
		border-bottom: 1px solid var(--color-border-strong);
	}
	button {
		display: grid;
		grid-template-columns: 2.2rem 1fr 1.5rem;
		align-items: center;
		gap: 1rem;
		width: 100%;
		padding: 1.5rem 0;
		text-align: left;
	}
	.n {
		font-size: 0.6rem;
		color: var(--color-text-faint);
	}
	.q {
		font-size: clamp(1.05rem, 1.6vw, 1.25rem);
		font-weight: 600;
		letter-spacing: -0.02em;
		transition: color var(--duration-normal);
	}
	button:hover .q,
	.on .q {
		color: var(--color-primary);
	}
	.pm {
		position: relative;
		width: 1.5rem;
		height: 1.5rem;
	}
	.pm::before,
	.pm::after {
		content: '';
		position: absolute;
		left: 50%;
		top: 50%;
		width: 0.9rem;
		height: 1.5px;
		background: currentColor;
		translate: -50% -50%;
		transition: transform 0.45s var(--ease-out);
	}
	.pm::after {
		transform: rotate(90deg);
	}
	.on .pm::after {
		transform: rotate(0deg);
	}
	.on .pm::before {
		transform: rotate(180deg);
	}
	.a p {
		padding: 0 2.5rem 1.6rem 3.2rem;
		font-size: 0.92rem;
		max-width: 42rem;
	}
	@media (max-width: 900px) {
		.grid {
			grid-template-columns: 1fr;
		}
		header {
			position: static;
		}
		.a p {
			padding: 0 0 1.4rem 3.2rem;
		}
	}
</style>
