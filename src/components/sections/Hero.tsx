import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';
import { EditorialStar } from '../ui/EditorialStar';
import { PhysicalCardMockup } from '../card/PhysicalCardMockup';
import { DigitalCardPreview } from '../card/DigitalCardPreview';
import { sampleProfile } from '../../data/demo';

export function Hero() {
    const reduced = useReducedMotion();
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const rotateX = useSpring(y, { stiffness: 100, damping: 25 });
    const rotateY = useSpring(x, { stiffness: 100, damping: 25 });
    const enter = (delay: number) => ({
        initial: false as const,
        animate: reduced ? {} : { opacity: [0.35, 1], y: [16, 0] },
        transition: { duration: .75, delay },
    });

    return (
        <section className="hero section-shell" id="inicio" aria-labelledby="hero-heading">
            <div className="hero-copy">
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
            </div>

            <motion.div
                className="hero-visual"
                {...enter(.1)}
                onPointerMove={event => {
                    if (reduced || event.pointerType !== 'mouse') return;
                    const rect = event.currentTarget.getBoundingClientRect();
                    x.set(((event.clientX - rect.left) / rect.width - .5) * 6);
                    y.set(-((event.clientY - rect.top) / rect.height - .5) * 6);
                }}
                onPointerLeave={() => { x.set(0); y.set(0); }}
            >
                <div className="editorial-scene" role="img" aria-label="Tarjeta Tap Mola y su perfil digital abierto en un móvil, sobre una mesa de nogal">
                    <div className="scene-wood" />
                    <div className="scene-light" />
                    <div className="scene-shadow" />
                    <div className="scene-vase" />
                    <motion.div
                        className="hero-card-group"
                        inert
                        aria-hidden="true"
                        style={{ rotateX: reduced ? 0 : rotateX, rotateY: reduced ? 0 : rotateY }}
                    >
                        <div className="hero-phone">
                            <div className="phone-island" />
                            <DigitalCardPreview card={sampleProfile} demo />
                        </div>
                        <PhysicalCardMockup className="hero-card-front" name={sampleProfile.name} />
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
}
