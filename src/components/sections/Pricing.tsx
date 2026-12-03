import { pricing, whatsappUrl } from '../../data/config';
import { Reveal } from '../ui/Reveal';

const extraPrice = pricing[1].price - pricing[0].price;

export function Pricing() {
    return (
        <section className="pricing-section section-shell" id="precios" aria-labelledby="pricing-heading">
            <Reveal className="pricing-heading">
                <h2 id="pricing-heading">Precios</h2>
            </Reveal>
            <div className="pricing-options">
                {pricing.map(({ quantity, title, price, description }) => (
                    <Reveal key={quantity} delay={quantity === 2 ? .08 : 0}>
                        <article className={quantity === 2 ? 'price-option price-pair' : 'price-option'}>
                            <h3>{title}</h3>
                            <p className="price-amount">{price}<span> €</span></p>
                            <p className="price-description">{description}</p>
                            {quantity === 2 && <p className="price-highlight">Una tarjeta extra por solo {extraPrice} €</p>}
                            <a className="price-choice" href={whatsappUrl(quantity)} aria-label={`Pedir ${quantity} ${quantity === 1 ? 'tarjeta' : 'tarjetas'} por WhatsApp`}>
                                Pedir {quantity} {quantity === 1 ? 'tarjeta' : 'tarjetas'}
                            </a>
                        </article>
                    </Reveal>
                ))}
            </div>
        </section>
    );
}
