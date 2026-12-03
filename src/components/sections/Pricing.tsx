import { pricing, whatsappUrl } from '../../data/config';
import { Reveal } from '../ui/Reveal';

export function Pricing() {
    return (
        <section className="pricing-section section-shell" id="precios" aria-labelledby="pricing-heading">
            <Reveal className="pricing-heading">
                <h2 id="pricing-heading">Precios</h2>
                <p>Ambas opciones incluyen tu perfil digital personalizado.</p>
            </Reveal>
            <div className="pricing-options">
                {pricing.map(({ quantity, title, price }) => (
                    <Reveal key={quantity} delay={quantity === 2 ? .08 : 0}>
                        <article className={quantity === 2 ? 'price-option price-pair' : 'price-option'}>
                            <h3>{title}</h3>
                            <p className="price-amount">{price}<span> €</span></p>
                            <a className="price-choice" href={whatsappUrl(quantity)} aria-label={`Pedir ${title.toLowerCase()} por WhatsApp`}>
                                {quantity === 1 ? 'Pedir 1 tarjeta' : 'Pedir 2 tarjetas'}
                            </a>
                        </article>
                    </Reveal>
                ))}
            </div>
        </section>
    );
}
