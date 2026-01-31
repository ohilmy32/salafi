import React from 'react';
import { HeartIcon, ArrowUpIcon } from './Icons';

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer style={{
            backgroundColor: 'var(--color-surface-dark)',
            color: 'var(--color-white)',
            padding: '80px 0 40px 0',
            borderRadius: 'var(--radius-card) var(--radius-card) 0 0',
            position: 'relative'
        }}>
            <div className="container">
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: '40px',
                    marginBottom: '60px',
                    flexWrap: 'wrap'
                }}>
                    <div>
                        <div style={{ marginBottom: '24px' }}>
                            <img
                                src="https://res.cloudinary.com/df1qocyat/image/upload/v1769740176/white_b1b0ie.png"
                                alt="Naseeb"
                                style={{ height: '2.5rem' }}
                            />
                        </div>
                        <p style={{
                            color: 'rgba(255,255,255,0.6)',
                            maxWidth: '450px',
                            fontSize: '1.125rem',
                            lineHeight: 1.6
                        }}>Halal, intentional, and intelligent matchmaking<br />for the modern Muslim.</p>
                    </div>
                    <a href="https://mcnffge73ho.typeform.com/to/Uo1qyaDL" style={{
                        backgroundColor: 'var(--color-accent)',
                        color: 'var(--color-white)',
                        padding: '12px 32px',
                        borderRadius: 'var(--radius-button)',
                        textDecoration: 'none',
                        fontSize: '1rem',
                        fontWeight: 600,
                        transition: 'transform 0.2s ease',
                        whiteSpace: 'nowrap'
                    }}>
                        Apply Now
                    </a>
                </div>
                <div style={{
                    borderTop: '1px solid rgba(255,255,255,0.1)',
                    paddingTop: '32px',
                    fontSize: '0.9rem',
                    color: 'rgba(255,255,255,0.4)'
                }}>
                    © 2026 Naseeb Inc. All rights reserved.
                </div>

            </div>
        </footer>
    );
};

export default Footer;
