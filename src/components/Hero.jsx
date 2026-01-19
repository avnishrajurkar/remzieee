import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero = () => {
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 200]);
    const y2 = useTransform(scrollY, [0, 500], [0, -150]);

    return (
        <section style={{ height: '100vh', width: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>

            {/* Background Elements */}
            <div style={{ position: 'absolute', top: '20%', left: '10%', width: '300px', height: '300px', background: 'var(--neon-green)', filter: 'blur(150px)', opacity: 0.2 }}></div>
            <div style={{ position: 'absolute', bottom: '10%', right: '10%', width: '400px', height: '400px', background: 'var(--neon-pink)', filter: 'blur(150px)', opacity: 0.15 }}></div>

            <motion.div style={{ position: 'relative', zIndex: 1, textAlign: 'center', y: y1 }}>
                <motion.h1
                    initial={{ opacity: 0, y: 100 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="brand-font"
                    style={{ fontSize: 'clamp(4rem, 15vw, 12rem)', lineHeight: 0.9, color: 'var(--white)', textTransform: 'uppercase', marginBottom: '20px' }}
                >
                    <span className="glitch-wrapper" data-text="WEAR">WEAR</span> <br />
                    <span style={{ color: 'transparent', WebkitTextStroke: '2px var(--neon-green)' }}>THE NOISE</span>
                </motion.h1>
            </motion.div>

            <motion.div style={{ y: y2, marginTop: '50px' }}>
                <p style={{ fontFamily: 'Inter', fontSize: '1.2rem', maxWidth: '400px', margin: '0 auto', textAlign: 'center', opacity: 0.8 }}>
                    Streetwear for the lucid generation. <br />
                    Designed in chaos. Worn in silence.
                </p>

                <motion.button
                    whileHover={{ scale: 1.05, backgroundColor: 'var(--neon-green)', color: 'var(--deep-black)' }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                        marginTop: '40px',
                        padding: '15px 40px',
                        fontSize: '1rem',
                        fontWeight: 800,
                        background: 'transparent',
                        border: '2px solid var(--neon-green)',
                        color: 'var(--neon-green)',
                        cursor: 'none' // forcing cursor none for the custom cursor feel
                    }}
                >
                    SHOP DROP 001
                </motion.button>
            </motion.div>

            {/* Marquee Text at bottom */}
            <div style={{ position: 'absolute', bottom: 0, width: '100%', padding: '20px 0', background: 'var(--neon-green)', color: 'var(--deep-black)', overflow: 'hidden', whiteSpace: 'nowrap', zIndex: 10 }}>
                <motion.div
                    animate={{ x: [0, -1000] }}
                    transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
                    style={{ display: 'inline-block', fontSize: '2rem', fontWeight: 800, fontFamily: 'Syne' }}
                >
                    REMZIE • LIMITED DROPS • HAND CULTIVATED DESIGNS • WEARABLE ART • REMZIE • LIMITED DROPS • HAND CULTIVATED DESIGNS • WEARABLE ART •
                </motion.div>
                <motion.div
                    animate={{ x: [0, -1000] }}
                    transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
                    style={{ display: 'inline-block', fontSize: '2rem', fontWeight: 800, fontFamily: 'Syne' }}
                >
                    REMZIE • LIMITED DROPS • HAND CULTIVATED DESIGNS • WEARABLE ART • REMZIE • LIMITED DROPS • HAND CULTIVATED DESIGNS • WEARABLE ART •
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
