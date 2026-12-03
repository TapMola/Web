import { Mail, MessageCircle } from 'lucide-react';
import { CONTACT_EMAIL, CONTACT_PHONE, EMAIL_URL, whatsappUrl } from '../../data/config';
import { Reveal } from '../ui/Reveal';

export function FinalCTA() {
    return (
        <section className="final-cta section-shell" id="contacto" aria-labelledby="contact-heading">
            <div className="final-architecture" aria-hidden="true"><div /><div /><div /></div>
            <Reveal>
                <h2 id="contact-heading">Pide tu <em>tarjeta.</em></h2>
                <div className="contact-actions">
                    <a className="button button-cream" href={whatsappUrl()}>
                        <MessageCircle size={19} aria-hidden="true" />
                        <span>WhatsApp <span className="contact-detail">{CONTACT_PHONE}</span></span>
                    </a>
                    <a className="text-link" href={EMAIL_URL}>
                        <Mail size={18} aria-hidden="true" />
                        {CONTACT_EMAIL}
                    </a>
                </div>
            </Reveal>
            <span className="final-signature" aria-hidden="true">tm.</span>
        </section>
    );
}
