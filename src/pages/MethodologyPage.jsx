import React from 'react';
import Navigation from '../components/Navigation';

const MethodologyPage = () => (
    <>
        <Navigation />
        <main className="w-full max-w-[1200px] rounded-[32px] p-12" style={{ backgroundColor: 'var(--card-cream)', minHeight: 'calc(100vh - 140px)' }}>
            <h1 className="text-5xl font-bold mb-8" style={{ color: 'var(--text-dark)' }}>Our Methodology</h1>
            <p className="text-lg leading-relaxed mb-6" style={{ color: 'var(--text-muted)' }}>
                At Naseeb, we believe that meaningful connections are built on shared values, not superficial judgments. Our AI-powered approach focuses on deep conversations that reveal character, intentions, and compatibility.
            </p>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                Through guided dialogue, we help you articulate your vision for marriage while maintaining Islamic principles of modesty and respect throughout the courtship process.
            </p>
        </main>
    </>
);

export default MethodologyPage;
