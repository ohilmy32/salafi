import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { HeartIcon } from './Icons';

const Navigation = () => {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            const threshold = window.innerWidth < 768 ? 10 : 50;

            if (currentScrollY > threshold) {
                setIsVisible(false);
            } else {
                setIsVisible(true);
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav style={{
            position: 'fixed',
            top: '0',
            left: '0',
            width: '100%',
            backgroundColor: 'transparent',
            zIndex: 1000,
            opacity: isVisible ? 1 : 0,
            pointerEvents: isVisible ? 'auto' : 'none',
            transition: 'opacity 0.3s ease'
        }} className="nav-container">
            <Link to="/" style={{ display: 'flex', alignItems: 'center', lineHeight: 0 }}>
                <img
                    src="https://res.cloudinary.com/df1qocyat/image/upload/v1769739954/lets_try_this_u0ix4o.png"
                    alt="Naseeb"
                    style={{ height: '2.4rem', display: 'block' }}
                />
            </Link>
            <div style={{ display: 'flex', gap: '32px' }}>
                {/* Links removed as per request */}
            </div>
            <a href="https://mcnffge73ho.typeform.com/to/Uo1qyaDL" style={{
                backgroundColor: '#D81e5b',
                color: 'var(--color-white)',
                padding: '10px 24px',
                borderRadius: 'var(--radius-button)',
                textDecoration: 'none',
                fontSize: '0.9rem',
                fontWeight: 600,
                transition: 'all 0.3s ease'
            }}>Apply Now</a>
        </nav>
    );
};

export default Navigation;
