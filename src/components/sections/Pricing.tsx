import { useState } from 'react';
import { cardQuantity, orderTotal, pricing } from '../../data/config';
import { Reveal } from '../ui/Reveal';

export function Pricing({ onOrder }: { onOrder: (quantity: number) => void }) {
    const [copiesQuantity, setCopiesQuantity] = useState<number>(pricing.minimumWithCopies);
    const options = [
        {
            title: 'Tu tarjeta',
            quantity: 1,
            description: 'Una tarjeta física NFC con diseño y perfil digital totalmente personalizados.',
        },
        {
            title: 'Copias adicionales',
            quantity: copiesQuantity,
            description: `${copiesQuantity} tarjetas físicas NFC idénticas, con el mismo diseño y perfil digital.`,
        },
    ];

    return (
        <section className="pricing-section section-shell" id="precios" aria-labelledby="pricing-heading">
            <Reveal className="pricing-heading">
                <h2 id="pricing-heading">Precios</h2>
            </Reveal>
            <div className="pricing-options">
                {options.map(({ title, quantity, description }) => {
                    const hasCopies = quantity > 1;
                    const total = orderTotal(quantity);

                    return (
                        <Reveal key={title} delay={hasCopies ? .08 : 0}>
                            <article className={hasCopies ? 'price-option price-pair' : 'price-option'}>
                                <h3>{title}</h3>
                                <p className="price-amount">{total}<span> €</span></p>
                                <p className="price-description">{description}</p>
                                {hasCopies && (
                                    <>
                                        <p className="price-highlight">Cada tarjeta extra por solo {pricing.extraCard}&nbsp;€</p>
                                        <div className="price-quantity" role="group" aria-label="Cantidad de tarjetas">
                                            <button
                                                type="button"
                                                aria-label="Quitar una tarjeta"
                                                disabled={quantity <= pricing.minimumWithCopies}
                                                onClick={() => setCopiesQuantity(current => Math.max(pricing.minimumWithCopies, current - 1))}
                                            >
                                                −
                                            </button>
                                            <span aria-hidden="true">{quantity}</span>
                                            <button
                                                type="button"
                                                aria-label="Añadir una tarjeta"
                                                onClick={() => setCopiesQuantity(current => current + 1)}
                                            >
                                                +
                                            </button>
                                            <span className="sr-only" role="status">{cardQuantity(quantity)}, {total} €</span>
                                        </div>
                                    </>
                                )}
                                <a className="price-choice" href="#contacto" onClick={() => onOrder(quantity)}>
                                    {hasCopies ? `Pedir ${cardQuantity(quantity)}` : 'Pedir mi tarjeta'}
                                </a>
                            </article>
                        </Reveal>
                    );
                })}
            </div>
        </section>
    );
}
