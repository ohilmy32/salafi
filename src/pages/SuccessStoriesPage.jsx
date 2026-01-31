import React from 'react';
import Navigation from '../components/Navigation';

const SuccessStoriesPage = () => (
    <>
        <Navigation />
        <main className="w-full max-w-[1200px] rounded-[32px] p-12" style={{ backgroundColor: 'var(--card-dark)', color: 'var(--text-light)', minHeight: 'calc(100vh - 140px)' }}>
            <h1 className="text-5xl font-bold mb-8">Success Stories</h1>
            <p className="text-lg leading-relaxed mb-6 opacity-80">
                Alhamdulillah, we've helped countless individuals find their life partners through meaningful, faith-centered conversations.
            </p>
            <p className="text-lg leading-relaxed opacity-80">
                Read inspiring stories from couples who found their naseeb through our platform, building marriages rooted in mutual respect, shared values, and devotion to Allah.
            </p>
        </main>
    </>
);

export default SuccessStoriesPage;
