import React, { useState } from 'react';
import { motion } from 'framer-motion';

const products = [
    {
        id: 1,
        name: 'ACID WASH TEE',
        price: '₹999',
        image: '/tshirt-acid.png',
        lore: "Forged in the digital underground. Reactive dyes meet cyber-sigilism.",
        tags: ["ACID WASH", "NEON", "CYBER"]
    },
    {
        id: 2,
        name: 'NEO-TOKYO GLITCH',
        price: '₹1499',
        image: '/tshirt-void.png',
        lore: "System failure detected. Wear the corruption. Inspired by nightlife in 2077.",
        tags: ["HEAVYWEIGHT", "GLITCH", "ANIME"]
    },
    {
        id: 3,
        name: 'LIQUID CHROME',
        price: '₹1299',
        image: '/tshirt-glitch.png',
        lore: "Fluid mechanics for the rigid mind. Soft cotton, hard aesthetics.",
        tags: ["CHROME", "GEOMETRIC", "MINIMAL"]
    },
];

const ProductCard = ({ product }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            style={{
                background: 'var(--deep-black)',
                border: '1px solid #333',
                overflow: 'hidden',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column'
            }}
        >
            <div style={{ position: 'relative', height: '400px', background: '#1a1a1a', overflow: 'hidden' }}>
                <motion.img
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.4 }}
                    src={product.image}
                    alt={product.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />

                {/* Overlay Context/Lore on Hover */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        background: 'rgba(0,0,0,0.7)',
                        padding: '20px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                        textAlign: 'center'
                    }}
                >
                    <p style={{ fontFamily: 'Syne', fontSize: '1.5rem', fontWeight: 700, color: 'var(--neon-green)', marginBottom: '10px' }}>
                        // DATA LOG
                    </p>
                    <p style={{ fontFamily: 'Inter', fontSize: '1rem', color: 'var(--white)', lineHeight: 1.5, marginBottom: '20px' }}>
                        {product.lore}
                    </p>
                    <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap', justifyContent: 'center' }}>
                        {product.tags.map(tag => (
                            <span key={tag} style={{ border: '1px solid var(--white)', padding: '2px 8px', fontSize: '0.7rem', color: 'var(--white)' }}>
                                {tag}
                            </span>
                        ))}
                    </div>
                </motion.div>
            </div>

            <div style={{ padding: '20px', flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div style={{ marginBottom: '15px' }}>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '5px', color: 'var(--white)', letterSpacing: '-0.5px' }}>{product.name}</h3>
                    <p style={{ color: 'var(--neon-green)', fontWeight: 600, fontSize: '1.1rem' }}>{product.price}</p>
                </div>

                <motion.button
                    whileHover={{ scale: 1.02, backgroundColor: 'var(--white)', color: 'var(--deep-black)' }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                        padding: '12px 0',
                        width: '100%',
                        background: 'transparent',
                        color: 'var(--white)',
                        border: '1px solid var(--white)',
                        fontWeight: 700,
                        cursor: 'none',
                        textTransform: 'uppercase'
                    }}
                >
                    Add to Cart
                </motion.button>
            </div>
        </motion.div>
    );
}

const ProductShowcase = () => {
    return (
        <section id="collection" style={{ padding: '100px 20px', background: 'var(--panel-black)' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    style={{ marginBottom: '80px', textAlign: 'center' }}
                >
                    <h2 className="brand-font" style={{ fontSize: 'clamp(3rem, 5vw, 5rem)', color: 'var(--white)', marginBottom: '20px' }}>
                        THE <span className="text-neon">ARCHIVE</span>
                    </h2>
                    <p style={{ fontFamily: 'Inter', opacity: 0.7, maxWidth: '600px', margin: '0 auto' }}>
                        Limited run pieces. Once they are gone, they remain in the digital void forever. No restocks. No compromises.
                    </p>
                </motion.div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px' }}>
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProductShowcase;
