import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Preloader = () => {
    const [loading, setLoading] = useState(true);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setTimeout(() => setLoading(false), 500);
                    return 100;
                }
                return prev + Math.floor(Math.random() * 10) + 1;
            });
        }, 150);
        return () => clearInterval(interval);
    }, []);

    return (
        <AnimatePresence>
            {loading && (
                <motion.div
                    exit={{ y: '-100%', transition: { duration: 0.8, ease: "easeInOut" } }}
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        width: '100vw',
                        height: '100vh',
                        background: '#000',
                        color: 'var(--neon-green)',
                        zIndex: 10000,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                        fontFamily: 'Syne'
                    }}
                >
                    <h2 style={{ fontSize: '4rem', fontWeight: 800 }}>REMZIE</h2>
                    <p style={{ fontFamily: 'monospace', fontSize: '1.2rem', marginTop: '20px' }}>
                        SYSTEM LOADING... {Math.min(progress, 100)}%
                    </p>
                    <div style={{ width: '300px', height: '4px', background: '#333', marginTop: '20px' }}>
                        <motion.div
                            style={{ width: `${Math.min(progress, 100)}%`, height: '100%', background: 'var(--neon-green)' }}
                        />
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Preloader;
