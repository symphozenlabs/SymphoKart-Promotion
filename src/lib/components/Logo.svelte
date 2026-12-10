<script>
	/**
	 * SymphoKart logo lockup (lotus-cart mark + wordmark), cut from the master
	 * logo.png. `light` swaps to the white-wordmark variant for dark backgrounds.
	 */
	let { light = false, height = 40 } = $props();
</script>

<img
	class="logo"
	src={light ? '/brand/symphokart-logo-light.png' : '/brand/symphokart-logo.png'}
	alt="SymphoKart"
	width={Math.round(height * (417 / 112))}
	{height}
	style:height="{height}px"
/>

<style>
	.logo {
		display: block;
		width: auto;
		user-select: none;
		-webkit-user-drag: none;
	}
</style>
