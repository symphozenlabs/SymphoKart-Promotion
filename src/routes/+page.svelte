<script>
	import Nav from '#lib/components/Nav.svelte';
	import Hero from '#lib/components/Hero.svelte';
	import Channels from '#lib/components/Channels.svelte';
	import Features from '#lib/components/Features.svelte';
	import BotSteps from '#lib/components/BotSteps.svelte';
	import SyncPos from '#lib/components/SyncPos.svelte';
	import Themes from '#lib/components/Themes.svelte';
	import Crm from '#lib/components/Crm.svelte';
	import Pricing from '#lib/components/Pricing.svelte';
	import Faq from '#lib/components/Faq.svelte';
	import Cta from '#lib/components/Cta.svelte';
	import Footer from '#lib/components/Footer.svelte';

	const title = 'SymphoKart: your ecommerce store, on autopilot';
	const description =
		'Put your ecommerce store on autopilot: online store, offline POS, inventory sync, Instagram selling and CRM, run automatically and managed from WhatsApp. Unlimited themes. Lifetime licence or pay as you go. By SymphoZen Labs.';
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:type" content="website" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<Nav />
<main>
	<Hero />
	<Channels />
	<Features />
	<BotSteps />
	<SyncPos />
	<Themes />
	<Crm />
	<Pricing />
	<Faq />
	<Cta />
</main>
<Footer />
