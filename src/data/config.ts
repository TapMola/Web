export const CONTACT_EMAIL = 'tapmolanfc@gmail.com';
export const CONTACT_PHONE = '+34 654 431 185';

export const pricing = {
    firstCard: 25,
    extraCard: 5,
    minimumWithCopies: 2,
} as const;

export function orderTotal(quantity: number) {
    return pricing.firstCard + (quantity - 1) * pricing.extraCard;
}

export function cardQuantity(quantity: number) {
    return `${quantity} ${quantity === 1 ? 'tarjeta' : 'tarjetas'}`;
}

export function orderContactLinks(quantity: number) {
    const product = quantity === 1 ? 'una tarjeta personalizada' : 'tarjetas personalizadas';
    const details = quantity === 1 ? 'personalizada' : 'con el mismo diseño y perfil digital';
    const message = [
        `¡Hola! Me gustaría pedir ${product} de TapMola.`,
        '',
        `Cantidad: ${cardQuantity(quantity)} NFC ${details}.`,
        `Precio total: ${orderTotal(quantity)} €.`,
        '',
        'Me gustaría saber cómo podemos empezar con el diseño.',
    ];

    const subject = encodeURIComponent('Pedido de tarjeta TapMola');

    return {
        whatsapp: `https://wa.me/${CONTACT_PHONE.replace(/\D/g, '')}?text=${encodeURIComponent(message.join('\n'))}`,
        email: `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${encodeURIComponent(message.join('\r\n'))}`,
    };
}
