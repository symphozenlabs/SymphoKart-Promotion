<script>
	import Icon from './Icon.svelte';
	import { reveal } from '#lib/actions/reveal.js';
	import { email, phones, whatsapp, demoMail } from '#lib/contact.js';
</script>

<section class="cta dark" id="contact">
	<span class="watermark" aria-hidden="true">Kart</span>
	<div class="container inner">
		<span class="index" aria-hidden="true">08 / NEXT</span>
		<div>
			<p class="eyebrow" use:reveal>Start a conversation</p>
			<h2 use:reveal={{ delay: 80 }}>Open your store <em>in a chat.</em></h2>
			<p class="lede" use:reveal={{ delay: 160 }}>
				See SymphoKart running on your own products in a 20-minute demo. We'll set up a
				sample store and bot so you can try it from your phone.
			</p>
			<ul class="contact" use:reveal={{ delay: 240 }}>
				<li>
					<Icon name="mail" size={16} />
					<a href="mailto:{email}">{email}</a>
				</li>
				{#each phones as p}
					<li>
						<Icon name="phone" size={16} />
						<a href="tel:+{p.e164}">{p.display}</a>
					</li>
				{/each}
			</ul>
		</div>
		<div class="links">
			<a class="cta-link" href={demoMail} use:reveal={{ delay: 200 }}>
				Book a demo <Icon name="arrow" size={20} />
			</a>
			<a class="cta-link alt" href={whatsapp} target="_blank" rel="noopener" use:reveal={{ delay: 300 }}>
				Chat with the bot <Icon name="chat" size={20} />
			</a>
		</div>
	</div>
</section>

<style>
	.cta {
		position: relative;
		overflow: hidden;
		padding-block: clamp(6rem, 12vw, 10rem);
		border-top: 1px solid #ffffff1f;
	}
	.watermark {
		position: absolute;
		right: -2vw;
		bottom: -22%;
		font-family: var(--font-display);
		font-size: clamp(16rem, 34vw, 36rem);
		line-height: 1;
		color: #ffffff06;
		pointer-events: none;
		letter-spacing: -0.05em;
	}
	.inner {
		position: relative;
		display: grid;
		grid-template-columns: 1.2rem 1fr auto;
		align-items: end;
		gap: clamp(1.5rem, 4vw, 4rem);
	}
	.index {
		writing-mode: vertical-rl;
		align-self: start;
		font-size: 0.56rem;
		letter-spacing: 0.15em;
		color: #ffffff4d;
	}
	h2 {
		margin: 1.2rem 0 1.4rem;
		max-width: 14ch;
	}
	h2 :global(em) {
		color: var(--color-primary-soft);
	}
	.contact {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem 1.75rem;
		margin-top: 2rem;
		font-size: 0.88rem;
	}
	.contact li {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		color: var(--color-primary-soft);
	}
	.contact a {
		color: #ffffffd9;
		border-bottom: 1px solid #ffffff33;
		transition:
			color var(--duration-normal),
			border-color var(--duration-normal);
	}
	.contact a:hover {
		color: #fff;
		border-color: var(--color-primary-soft);
	}
	.links {
		display: flex;
		gap: 1rem;
	}
	.cta-link {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		width: 11rem;
		aspect-ratio: 1;
		padding: 1.25rem;
		border: 1px solid #fff3;
		color: #fff;
		font-size: 0.82rem;
		font-weight: 620;
		transition:
			background var(--duration-normal),
			border-color var(--duration-normal),
			transform var(--duration-normal) var(--ease-out);
	}
	.cta-link :global(svg) {
		align-self: flex-end;
		transition: transform var(--duration-normal) var(--ease-out);
	}
	.cta-link:hover {
		background: var(--color-primary);
		border-color: var(--color-primary);
		transform: translateY(-4px);
	}
	.cta-link:hover :global(svg) {
		transform: translate(3px, -3px);
	}
	.cta-link.alt:hover {
		background: #fff;
		color: var(--color-ink);
		border-color: #fff;
	}
	@media (max-width: 860px) {
		.inner {
			grid-template-columns: 1fr;
		}
		.index {
			display: none;
		}
		.links {
			flex-direction: column;
		}
		.cta-link {
			width: 100%;
			aspect-ratio: auto;
			flex-direction: row;
			align-items: center;
			min-height: 4.2rem;
		}
		.cta-link :global(svg) {
			align-self: auto;
		}
	}
</style>
