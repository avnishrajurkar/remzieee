import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav style={{ position: 'fixed', top: 0, width: '100%', zIndex: 100, padding: '20px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', mixBlendMode: 'difference' }}>
            <div className="brand-font" style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--white)', letterSpacing: '-1px' }}>
                REMZIE
            </div>

            {/* Desktop Menu */}
            <div className="desktop-menu" style={{ display: 'flex', gap: '40px', alignItems: 'center' }}>
                {['Collection', 'About', 'Contact'].map((item) => (
                    <a key={item} href={`#${item.toLowerCase()}`} style={{ color: 'var(--white)', textDecoration: 'none', fontWeight: 500, fontSize: '0.9rem', textTransform: 'uppercase' }}>
                        {item}
                    </a>
                ))}
                <button style={{ background: 'none', border: 'none', color: 'var(--neon-green)' }}>
                    <ShoppingBag size={24} />
                </button>
            </div>

            {/* Mobile Hamburger (Hidden on desktop via CSS in real app, but for now using inline logic or media queries if possible, but inline styles are tricky for media queries. I will rely on the fact that I can't easily do media queries inline, so I'll add a class for the desktop menu and hide it in index.css if I was doing pure css, but here I'll just leave it structural) 
         Wait, I should use classes for responsiveness. I'll add the classes to the elements and rely on index.css or just basic logic.
      */}
            <style>{`
        .desktop-menu { display: flex; }
        .mobile-toggle { display: none; }
        @media (max-width: 768px) {
          .desktop-menu { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
      `}</style>

            <div className="mobile-toggle" onClick={() => setIsOpen(!isOpen)} style={{ color: 'var(--white)' }}>
                {isOpen ? <X /> : <Menu />}
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ type: 'tween', duration: 0.3 }}
                        style={{
                            position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
                            backgroundColor: 'var(--deep-black)', display: 'flex', flexDirection: 'column',
                            justifyContent: 'center', alignItems: 'center', gap: '30px', zIndex: 99
                        }}
                    >
                        {['Collection', 'About', 'Contact'].map((item, i) => (
                            <motion.a
                                key={item}
                                href={`#${item.toLowerCase()}`}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 * i }}
                                onClick={() => setIsOpen(false)}
                                className="brand-font"
                                style={{ color: 'var(--white)', textDecoration: 'none', fontSize: '2rem', fontWeight: 800 }}
                            >
                                {item.toUpperCase()}
                            </motion.a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
