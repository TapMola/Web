import type { CardData } from '../types/card.ts';
export function safeUrl(value: string): string | undefined {
    try {
        const url = new URL(value);
        return ['https:', 'http:'].includes(url.protocol) ? url.href : undefined;
    }
    catch {
        return undefined;
    }
}
const vEscape = (v: string) => v.replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/;/g, '\\;').replace(/,/g, '\\,');
export function vCard(card: CardData) {
    return ['BEGIN:VCARD', 'VERSION:3.0', `FN:${vEscape(card.name || 'Tu nombre')}`, `ORG:${vEscape(card.business)}`, `TITLE:${vEscape(card.role)}`, `EMAIL:${vEscape(card.email)}`, `TEL:${vEscape(card.phone)}`, card.website && `URL:${safeUrl(card.website) || ''}`, 'END:VCARD'].filter(Boolean).join('\r\n');
}
export function downloadContact(card: CardData) {
    const url = URL.createObjectURL(new Blob([vCard(card)], { type: 'text/vcard;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `${card.name || 'contacto'}.vcf`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}
