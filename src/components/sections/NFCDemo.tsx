import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, BatteryFull, RotateCcw, SignalHigh, Wifi } from 'lucide-react';
import { PhysicalCardMockup } from '../card/PhysicalCardMockup';
import { DigitalCardPreview } from '../card/DigitalCardPreview';
import { Reveal } from '../ui/Reveal';
import { sampleProfile } from '../../data/demo';

const statusText = {
    idle: 'Demostración preparada.',
    notification: 'Tarjeta NFC detectada.',
    profile: `Perfil digital de ${sampleProfile.name} abierto.`,
};

export function NFCDemo() {
    const [stage, setStage] = useState<keyof typeof statusText>('idle');
    const [run, setRun] = useState(0);
    const phone = useRef<HTMLDivElement>(null);
    const startButton = useRef<HTMLButtonElement>(null);
    const notification = useRef<HTMLButtonElement>(null);
    const focusProfile = useRef(false);
    const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
    const reduced = useReducedMotion();

    useEffect(() => () => clearTimeout(timer.current), []);

    function showProfile() {
        clearTimeout(timer.current);
        focusProfile.current = document.activeElement === notification.current;
        setStage('profile');
    }

    function activate() {
        if (stage !== 'idle') return;
        setStage('notification');
        timer.current = setTimeout(showProfile, reduced ? 200 : 1600);
    }

    function reset() {
        clearTimeout(timer.current);
        focusProfile.current = false;
        setStage('idle');
        setRun(current => current + 1);
        startButton.current?.focus({ preventScroll: true });
    }

    return (
        <section className="demo-section" id="experiencia" aria-labelledby="demo-heading">
            <div className="demo-layout section-shell">
                <Reveal className="demo-copy">
                    <h2 id="demo-heading">Acerca y <em>conecta.</em></h2>
                    <p className="body-copy">
                        {reduced ? 'Abre el perfil de ejemplo con el botón.' : 'Arrastra la tarjeta a la parte superior del móvil o pulsa el botón.'}
                    </p>
                    <button
                        ref={startButton}
                        className="button button-dark"
                        type="button"
                        onClick={activate}
                        aria-disabled={stage !== 'idle'}
                    >
                        {stage === 'idle' ? 'Probar demostración' : stage === 'notification' ? 'Conectando…' : 'Perfil abierto'}
                    </button>
                    <p className="demo-disclaimer">Demo simulada con un perfil ficticio.</p>
                </Reveal>

                <div className="demo-stage">
                    <div className={`phone ${stage === 'profile' ? 'phone-active' : ''}`} ref={phone}>
                        <div className="phone-island" />
                        <div className="phone-status" aria-hidden="true">
                            <span>9:41</span>
                            <span className="phone-indicators"><SignalHigh size={12} /><BatteryFull size={12} /></span>
                        </div>
                        <AnimatePresence mode="wait">
                            {stage === 'profile' ? (
                                <motion.div
                                    key="profile"
                                    className="demo-profile"
                                    role="region"
                                    aria-label="Perfil de ejemplo"
                                    tabIndex={0}
                                    ref={element => {
                                        if (element && focusProfile.current) {
                                            element.focus({ preventScroll: true });
                                            focusProfile.current = false;
                                        }
                                    }}
                                    initial={reduced ? false : { opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                >
                                    <DigitalCardPreview card={sampleProfile} demo />
                                </motion.div>
                            ) : (
                                <motion.div key="lock" className="phone-lock" exit={reduced ? undefined : { opacity: 0 }}>
                                    <p className="lock-date">Lunes, 12 de mayo</p>
                                    <span className="lock-clock" aria-hidden="true">9:41</span>
                                    <div className="lock-art" />
                                    <AnimatePresence>
                                        {stage === 'notification' && (
                                            <motion.button
                                                ref={notification}
                                                type="button"
                                                className="nfc-notification"
                                                initial={reduced ? false : { y: -15, opacity: 0 }}
                                                animate={{ y: 0, opacity: 1 }}
                                                onClick={showProfile}
                                            >
                                                <span><Wifi size={19} aria-hidden="true" /></span>
                                                <span><strong>Tarjeta NFC detectada</strong><small>Abrir el perfil de {sampleProfile.name}</small></span>
                                                <ArrowUpRight size={14} aria-hidden="true" />
                                            </motion.button>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            )}
                        </AnimatePresence>
                        {stage === 'notification' && <span className="nfc-pulse" aria-hidden="true" />}
                    </div>

                    {stage === 'idle' && (
                        <motion.div
                            key={run}
                            className="draggable-card"
                            drag={!reduced}
                            dragSnapToOrigin
                            dragMomentum={false}
                            whileDrag={{ scale: 1.03, cursor: 'grabbing' }}
                            onDragEnd={(_, info) => {
                                const rect = phone.current?.getBoundingClientRect();
                                const x = info.point.x - window.scrollX;
                                const y = info.point.y - window.scrollY;
                                if (rect && x >= rect.left - 32 && x <= rect.right + 32 &&
                                    y >= rect.top - 40 && y <= rect.top + rect.height * .55) {
                                    activate();
                                }
                            }}
                        >
                            <PhysicalCardMockup name={sampleProfile.name} />
                        </motion.div>
                    )}
                    {stage !== 'idle' && (
                        <button className="reset-demo text-link" type="button" onClick={reset}>
                            <RotateCcw size={15} aria-hidden="true" />Volver a probar
                        </button>
                    )}
                    <span className="sr-only" role="status">{statusText[stage]}</span>
                </div>
            </div>
        </section>
    );
}
