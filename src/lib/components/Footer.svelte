<script>
	import Logo from './Logo.svelte';
	import { email, phones, whatsapp } from '#lib/contact.js';

	const cols = [
		{
			title: 'Product',
			links: [
				['Features', '#features'],
				['Store bot', '#bot'],
				['POS & sync', '#sync'],
				['Themes', '#themes'],
				['CRM', '#crm'],
				['Pricing', '#pricing']
			]
		},
		{
			title: 'Company',
			links: [
				['SymphoZen Labs', 'https://symphozen.com'],
				['Other products', 'https://symphozen.com/#products'],
				['Contact', '#contact']
			]
		},
		{
			title: 'Get in touch',
			links: [
				[email, `mailto:${email}`],
				...phones.map((p) => [p.display, `tel:+${p.e164}`]),
				['WhatsApp us', whatsapp]
			]
		}
	];
</script>

<footer class="dark">
	<div class="container">
		<div class="top">
			<div class="brand">
				<Logo light height={52} />
				<span class="tagline">Building Smart eCommerce Ecosystems</span>
				<p>
					Commerce you can run from a conversation. An online store, offline POS, CRM and
					social selling, all in one system.
				</p>
				<span class="by">A <a href="https://symphozen.com" target="_blank" rel="noopener">SymphoZen Labs</a> product</span>
			</div>
			{#each cols as c}
				<div class="col">
					<h4>{c.title}</h4>
					<ul>
						{#each c.links as [label, href]}
							<li><a {href}>{label}</a></li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
		<div class="bottom">
			<span>© {new Date().getFullYear()} SymphoZen Labs. All rights reserved.</span>
			<span>Made in India · Made for the world</span>
		</div>
	</div>
</footer>

<style>
	footer {
		border-top: 1px solid #ffffff14;
		padding: 5rem 0 2rem;
		font-size: 0.84rem;
	}
	.top {
		display: grid;
		grid-template-columns: 1.6fr repeat(3, 1fr);
		gap: 3rem;
		padding-bottom: 4rem;
	}
	.tagline {
		display: block;
		margin-top: 0.9rem;
		font-size: 0.66rem;
		font-weight: 650;
		letter-spacing: 0.16em;
		text-transform: uppercase;
		color: var(--color-primary-soft);
	}
	.brand p {
		margin: 1.2rem 0;
		max-width: 22rem;
		font-size: 0.84rem;
	}
	.by {
		font-size: 0.74rem;
		color: #ffffff73;
	}
	.by a {
		color: var(--color-primary-soft);
	}
	h4 {
		font-size: 0.62rem;
		font-weight: 650;
		letter-spacing: 0.18em;
		text-transform: uppercase;
		color: var(--color-primary-soft);
		margin-bottom: 1.2rem;
	}
	ul {
		display: grid;
		gap: 0.65rem;
	}
	.col a {
		color: #ffffffa6;
		transition: color var(--duration-normal);
	}
	.col a:hover {
		color: #fff;
	}
	.bottom {
		display: flex;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: 1rem;
		padding-top: 1.6rem;
		border-top: 1px solid #ffffff14;
		font-size: 0.72rem;
		color: #ffffff59;
	}
	@media (max-width: 860px) {
		.top {
			grid-template-columns: 1fr 1fr;
		}
		.brand {
			grid-column: 1 / -1;
		}
	}
</style>
