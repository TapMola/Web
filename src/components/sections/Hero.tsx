import { motion, useReducedMotion } from 'motion/react';
import { EditorialStar } from '../ui/EditorialStar';

export function Hero() {
    const reduced = useReducedMotion();
    const enter = (delay: number) => ({
        initial: false as const,
        animate: reduced ? {} : { opacity: [0.35, 1], y: [16, 0] },
        transition: { duration: .75, delay },
    });

    return (
        <section className="hero section-shell" id="inicio" aria-labelledby="hero-heading">
            <motion.h1 id="hero-heading" {...enter(.05)}>
                Tu identidad,<br />
                <em>en un gesto.</em><span className="heading-spark"><EditorialStar /></span>
            </motion.h1>
            <motion.p className="hero-description" {...enter(.14)}>
                Acerca tu tarjeta NFC personalizada a un móvil para compartir tu contacto, tu marca y tus enlaces.
            </motion.p>
            <motion.div className="hero-actions" {...enter(.22)}>
                <a className="button button-dark" href="#contacto">Conseguir mi tarjeta</a>
                <a className="text-link" href="#experiencia">Ver la demo</a>
            </motion.div>
        </section>
    );
}
