import { Mail, MessageCircle } from 'lucide-react';
import { cardQuantity, CONTACT_EMAIL, CONTACT_PHONE, orderContactLinks, orderTotal } from '../../data/config';
import { Reveal } from '../ui/Reveal';

export function FinalCTA({ quantity }: { quantity: number | null }) {
    const { whatsapp, email } = orderContactLinks(quantity ?? 1);

    return (
        <section className="final-cta section-shell" id="contacto" aria-labelledby="contact-heading" tabIndex={-1}>
            <div className="final-architecture" aria-hidden="true"><div /><div /><div /></div>
            <Reveal>
                <h2 id="contact-heading">Pide tu <em>tarjeta.</em></h2>
                {quantity !== null && <p className="contact-order">{cardQuantity(quantity)} NFC · {orderTotal(quantity)} €</p>}
                <div className="contact-actions">
                    <a className="button button-cream" href={whatsapp}>
                        <MessageCircle size={19} aria-hidden="true" />
                        <span>WhatsApp <span className="contact-detail">{CONTACT_PHONE}</span></span>
                    </a>
                    <a className="text-link" href={email}>
                        <Mail size={18} aria-hidden="true" />
                        {CONTACT_EMAIL}
                    </a>
                </div>
            </Reveal>
            <span className="final-signature" aria-hidden="true">tm.</span>
        </section>
    );
}
