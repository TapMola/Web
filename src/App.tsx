import { MotionConfig } from 'motion/react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { NFCDemo } from './components/sections/NFCDemo';
import { Pricing } from './components/sections/Pricing';
import { FinalCTA } from './components/sections/FinalCTA';

export default function App() {
    return (
        <MotionConfig reducedMotion="user">
            <a className="skip-link" href="#contenido">Saltar al contenido</a>
            <Navbar />
            <main id="contenido" tabIndex={-1}>
                <Hero />
                <NFCDemo />
                <Pricing />
                <FinalCTA />
            </main>
            <Footer />
        </MotionConfig>
    );
}
