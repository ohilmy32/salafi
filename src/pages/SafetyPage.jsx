import React from 'react';
import Navigation from '../components/Navigation';

const SafetyPage = () => (
    <>
        <Navigation />
        <main className="w-full max-w-[1200px] rounded-[32px] p-12" style={{ backgroundColor: 'var(--card-cream)', minHeight: 'calc(100vh - 140px)' }}>
            <h1 className="text-5xl font-bold mb-8" style={{ color: 'var(--text-dark)' }}>Safety First</h1>
            <p className="text-lg leading-relaxed mb-6" style={{ color: 'var(--text-muted)' }}>
                Your safety and privacy are our highest priorities. All profiles undergo thorough verification, and our platform is designed with Islamic guidelines at its core.
            </p>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                We implement strict privacy controls, secure communication channels, and provide resources for safe courtship practices in accordance with Islamic traditions.
            </p>
        </main>
    </>
);

export default SafetyPage;
