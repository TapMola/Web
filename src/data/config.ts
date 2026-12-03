export const CONTACT_EMAIL = 'tapmolanfc@gmail.com';
export const CONTACT_PHONE = '+34 654 431 185';

export const pricing = [
    { quantity: 1, title: '1 tarjeta NFC personalizada', price: 25 },
    { quantity: 2, title: '2 tarjetas NFC personalizadas', price: 30 },
] as const;

export function whatsappUrl(quantity?: (typeof pricing)[number]['quantity']) {
    const product = quantity === 2 ? 'dos tarjetas NFC personalizadas' : 'una tarjeta NFC personalizada';
    const message = `¡Hola, Tap Mola! Me gustaría recibir información sobre ${product}.`;
    return `https://wa.me/${CONTACT_PHONE.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
}

export const EMAIL_URL = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Tarjeta NFC personalizada')}`;
