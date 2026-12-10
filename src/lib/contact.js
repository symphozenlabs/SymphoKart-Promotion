// Single source for contact details used across the page.
export const email = 'hello@symphozen.com';

export const phones = [
	{ display: '+91 97871 33999', e164: '919787133999' },
	{ display: '+91 78457 40611', e164: '917845740611' }
];

/** WhatsApp chat link (first number), pre-filled with a friendly opener. */
export const whatsapp = `https://wa.me/${phones[0].e164}?text=${encodeURIComponent(
	"Hi! I'd like to know more about SymphoKart."
)}`;

export const demoMail = `mailto:${email}?subject=${encodeURIComponent('SymphoKart demo request')}`;
