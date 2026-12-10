/**
 * Fades + lifts an element into view the first time it scrolls on screen.
 * Usage: <div use:reveal={{ delay: 120 }}>
 * @param {HTMLElement} node
 * @param {{ delay?: number, y?: number, threshold?: number }} [opts]
 */
export function reveal(node, opts = {}) {
	const { delay = 0, y = 28, threshold = 0.15 } = opts;

	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

	node.style.setProperty('--rv-delay', `${delay}ms`);
	node.style.setProperty('--rv-y', `${y}px`);
	node.classList.add('rv');

	const io = new IntersectionObserver(
		([entry]) => {
			if (entry.isIntersecting) {
				node.classList.add('rv-in');
				io.disconnect();
			}
		},
		{ threshold, rootMargin: '0px 0px -8% 0px' }
	);
	io.observe(node);

	return {
		destroy() {
			io.disconnect();
		}
	};
}

/**
 * Counts a number up from 0 when it scrolls into view.
 * Usage: <span use:countUp={{ to: 24 }}>24</span>
 * @param {HTMLElement} node
 * @param {{ to: number, duration?: number, suffix?: string }} opts
 */
export function countUp(node, opts) {
	const { to, duration = 1600, suffix = '' } = opts;
	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

	node.textContent = `0${suffix}`;
	let raf = 0;

	const io = new IntersectionObserver(
		([entry]) => {
			if (!entry.isIntersecting) return;
			io.disconnect();
			const start = performance.now();
			const tick = (/** @type {number} */ now) => {
				const t = Math.min(1, (now - start) / duration);
				const eased = 1 - Math.pow(1 - t, 4);
				node.textContent = `${Math.round(to * eased)}${suffix}`;
				if (t < 1) raf = requestAnimationFrame(tick);
			};
			raf = requestAnimationFrame(tick);
		},
		{ threshold: 0.6 }
	);
	io.observe(node);

	return {
		destroy() {
			io.disconnect();
			cancelAnimationFrame(raf);
		}
	};
}
