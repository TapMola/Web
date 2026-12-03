export const CONTACT_EMAIL = 'tapmolanfc@gmail.com';
export const CONTACT_PHONE = '+34 654 431 185';

export const pricing = [
    {
        quantity: 1,
        title: 'Tu tarjeta',
        price: 25,
        description: 'Una tarjeta física NFC con diseño y perfil digital totalmente personalizados.',
    },
    {
        quantity: 2,
        title: 'Por duplicado',
        price: 30,
        description: 'Dos tarjetas físicas NFC idénticas, con el mismo diseño y perfil digital.',
    },
] as const;

export function whatsappUrl(quantity?: (typeof pricing)[number]['quantity']) {
    const product = quantity === 2
        ? 'dos tarjetas NFC con el mismo diseño y perfil digital'
        : 'una tarjeta NFC personalizada';
    const message = `¡Hola, Tap Mola! Me gustaría recibir información sobre ${product}.`;
    return `https://wa.me/${CONTACT_PHONE.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
}

export const EMAIL_URL = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Tarjeta NFC personalizada')}`;
