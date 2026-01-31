import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import FeatureCard from '../components/FeatureCard';
import IPhoneMockup from '../components/IPhoneMockup';
import { HeartIcon, ChatIcon, LayersIcon, PlayIcon, LocationIcon } from '../components/Icons';
import NaseebChatbot from '../components/NaseebChatbot';

import CourtshipSection from '../components/CourtshipSection';

const HomePage = () => {
    return (
        <>
            {/* 
        This is the "combined" hero section.
        We use the HeroSection extracted from gg.js (which has the typing animation),
        instead of the original hero section from new naseeb.js.
      */}
            <div style={{ paddingTop: '0', paddingBottom: '0px' }}>
                <HeroSection />
            </div>

            <section style={{
                padding: '100px 0',
                backgroundColor: 'var(--color-white)',
                borderRadius: 'var(--radius-card) var(--radius-card) 0 0',
                marginTop: '-40px', // Overlap slightly with hero for effect if needed, or adjust spacing
                zIndex: 2,
                position: 'relative'
            }}>
                <div className="container">
                    <div style={{ maxWidth: '600px', marginBottom: '60px' }}>
                        <h2 style={{
                            fontSize: '2.5rem',
                            color: 'var(--color-surface-dark)',
                            marginBottom: '16px',
                            fontWeight: 700,
                            letterSpacing: '-0.02em',
                            lineHeight: 1.1
                        }}>Designed for Depth,<br />Not Volume.</h2>
                        <p style={{
                            fontSize: '1.125rem',
                            color: 'var(--color-text-muted)',
                            lineHeight: 1.6
                        }}>Modern dating apps treat people as options.<br />We treat you as a soul seeking a companion.</p>


                    </div>
                    <div className="features-grid">
                        <FeatureCard
                            icon="🤯"
                            title="No More Doom Swiping"
                            description="Naseeb knows who you are and matches you with purpose. With every interaction, it learns what truly matters to you and refines future matches."
                        />
                        <FeatureCard
                            icon="🤝"
                            title="Values Aligned"
                            description="Naseeb delves deep into niyyah, boundaries, and lifestyle, respecting your privacy while ensuring you only meet people compatible with your path."
                        />
                        <FeatureCard
                            icon="🫶"
                            title="Intentional Matches"
                            description="Naseeb matches you thoughtfully and shares the reasoning behind every introduction, so trust begins before the conversation does."
                        />
                    </div>
                </div>
            </section>

            <CourtshipSection />

            <section id="meet-naseeb" style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="split-section">
                        <div className="mobile-text-center">
                            <h2 style={{
                                fontSize: '3rem',
                                color: 'var(--color-surface-dark)',
                                marginBottom: '24px',
                                fontWeight: 700,
                                letterSpacing: '-0.02em',
                                lineHeight: 1.1
                            }}>Meet Your Naseeb</h2>
                            <p style={{
                                marginBottom: '24px',
                                fontSize: '1.125rem',
                                color: 'var(--color-text-muted)',
                                lineHeight: 1.6
                            }}>
                                Naseeb is your AI matchmaker that sees you with the matches that are truly the best for you.
                            </p>
                            <p style={{
                                marginBottom: '32px',
                                fontSize: '1.125rem',
                                color: 'var(--color-text-muted)',
                                lineHeight: 1.6
                            }}>
                                No profile, no swipe.
                            </p>
                            <a href="https://mcnffge73ho.typeform.com/to/Uo1qyaDL" style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '12px',
                                backgroundColor: 'var(--color-surface-dark)',
                                color: 'var(--color-white)',
                                padding: '18px 40px',
                                borderRadius: 'var(--radius-button)',
                                fontWeight: 600,
                                textDecoration: 'none',
                                transition: 'transform 0.2s ease'
                            }}>
                                Apply Now
                            </a>
                        </div>
                        <IPhoneMockup>
                            <div style={{
                                background: 'var(--color-surface-dark)',
                                padding: '16px 20px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px'
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <div style={{
                                        width: '40px',
                                        height: '40px',
                                        background: 'var(--color-accent)',
                                        borderRadius: '12px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}>
                                        <HeartIcon style={{ stroke: 'white', width: '16px', height: '16px' }} />
                                    </div>
                                    <div>
                                        <h3 style={{
                                            color: 'white',
                                            fontSize: '1rem',
                                            marginBottom: '2px',
                                            fontWeight: 700
                                        }}>Naseeb</h3>
                                        <p style={{
                                            color: 'rgba(255,255,255,0.6)',
                                            fontSize: '0.8rem',
                                            margin: 0
                                        }}>1 min</p>
                                    </div>
                                </div>
                            </div>
                            <div style={{
                                flex: 1,
                                background: 'var(--color-bg)',
                                padding: '20px 16px',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'center'
                            }}>
                                <div style={{
                                    background: 'white',
                                    borderRadius: '20px',
                                    padding: '20px',
                                    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
                                }}>
                                    <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
                                        <div style={{
                                            width: '60px',
                                            height: '60px',
                                            borderRadius: '15px',
                                            backgroundImage: 'url(https://res.cloudinary.com/df1qocyat/image/upload/v1769719668/yasmin_qox2hc.jpg)',
                                            backgroundSize: 'cover',
                                            backgroundPosition: 'center'
                                        }}></div>
                                        <div style={{
                                            width: '60px',
                                            height: '60px',
                                            borderRadius: '15px',
                                            backgroundImage: 'url(https://res.cloudinary.com/df1qocyat/image/upload/v1769719668/unnamed-3_so2yif.jpg)',
                                            backgroundSize: 'cover',
                                            backgroundPosition: 'center'
                                        }}></div>
                                    </div>
                                    <div>
                                        <p style={{
                                            color: 'var(--color-text-main)',
                                            margin: 0,
                                            fontWeight: 600,
                                            marginBottom: '8px'
                                        }}>Meet Yasmin. We think you’d be a great match.</p>
                                        <p style={{
                                            color: 'var(--color-text-muted)',
                                            margin: 0,
                                            fontSize: '0.9rem',
                                            lineHeight: 1.4
                                        }}>
                                            Yasmin, 28, is Moroccan and lives in New York City. She’s an architect, prays five times a day, and values intention, sincerity, and a life rooted in faith.
                                        </p>
                                        <p style={{
                                            fontWeight: 500,
                                            marginTop: '12px',
                                            color: 'var(--color-accent)',
                                            margin: '12px 0 0 0'
                                        }}>Tap to meet Yasmin.</p>
                                    </div>
                                </div>
                            </div>
                        </IPhoneMockup>
                    </div>
                </div>
            </section>

            <section style={{
                background: '#D4AFB9',
                padding: '100px 0',
                color: 'var(--color-surface-dark)'
            }}>
                <div className="container">
                    <div className="split-section">
                        <div className="mobile-text-center">
                            <h2 style={{
                                fontSize: '3rem',
                                color: 'var(--color-surface-dark)',
                                marginBottom: '24px',
                                fontWeight: 700,
                                letterSpacing: '-0.02em',
                                lineHeight: 1.1
                            }}>Naseeb brings you together with intention and respect.</h2>
                            <p style={{
                                marginBottom: '24px',
                                fontSize: '1.125rem',
                                color: 'var(--color-text-main)',
                                lineHeight: 1.6
                            }}>
                                Designed for clarity and intention, removing noise and distractions so meaningful conversations can unfold naturally and honestly.
                            </p>
                            <p style={{
                                marginBottom: '24px',
                                fontSize: '1.125rem',
                                color: 'var(--color-text-main)',
                                lineHeight: 1.6
                            }}>
                                Naseeb thoughtfully arranges your first meeting based on your shared preferences and Islamic values.
                            </p>
                            <p style={{
                                marginBottom: '32px',
                                fontSize: '1.125rem',
                                color: 'var(--color-text-main)',
                                lineHeight: 1.6
                            }}>
                                All you have to do is show up with sincerity.
                            </p>
                            <Link to="/beta" style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '12px',
                                backgroundColor: '#D81e5b',
                                color: 'var(--color-white)',
                                padding: '18px 40px',
                                borderRadius: 'var(--radius-button)',
                                fontWeight: 600,
                                textDecoration: 'none',
                                transition: 'transform 0.2s ease',
                                boxShadow: '0 4px 20px rgba(217, 108, 44, 0.3)'
                            }}>
                                Join the Beta
                            </Link>
                        </div>
                        <IPhoneMockup>
                            <div style={{
                                flex: 1,
                                background: '#1C1B1A',
                                color: 'white',
                                padding: '24px 16px',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'space-between',
                                fontFamily: 'var(--font-jakarta)'
                            }}>
                                <div>
                                    <span style={{
                                        display: 'inline-block',
                                        backgroundColor: '#E65D25',
                                        color: 'white',
                                        fontSize: '0.65rem',
                                        fontWeight: '700',
                                        padding: '6px 10px',
                                        borderRadius: '100px',
                                        marginBottom: '16px'
                                    }}>
                                        Ready to Meet
                                    </span>

                                    <div style={{ textAlign: 'center', marginBottom: '12px' }}>
                                        <div style={{
                                            width: '90px',
                                            height: '90px',
                                            borderRadius: '50%',
                                            backgroundImage: "url('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop')",
                                            backgroundSize: 'cover',
                                            backgroundPosition: 'center',
                                            border: '3px solid #E65D25',
                                            margin: '0 auto 8px auto'
                                        }}></div>
                                        <h2 style={{ fontSize: '1.1rem', fontWeight: 700, margin: '0 0 4px 0', color: 'white' }}>Samer, 28</h2>
                                        <p style={{ fontSize: '0.7rem', opacity: 0.7, margin: 0, color: 'rgba(255,255,255,0.7)' }}>Software Engineer · London</p>
                                    </div>

                                    <div style={{
                                        background: 'rgba(255,255,255,0.05)',
                                        padding: '12px',
                                        borderRadius: '12px',
                                        fontSize: '0.7rem',
                                        lineHeight: '1.5',
                                        marginBottom: '12px',
                                        color: '#eee'
                                    }}>
                                        Both of you have agreed to move forward. Choose a time for your first video call.
                                    </div>
                                </div>

                                <div>
                                    <button style={{
                                        width: '100%',
                                        backgroundColor: '#E65D25',
                                        color: 'white',
                                        border: 'none',
                                        padding: '12px',
                                        borderRadius: '100px',
                                        fontWeight: '600',
                                        fontSize: '0.8rem',
                                        cursor: 'pointer',
                                        marginBottom: '8px'
                                    }}>
                                        Schedule Video Call
                                    </button>

                                    <div style={{
                                        display: 'grid',
                                        gridTemplateColumns: 'repeat(3, 1fr)',
                                        gap: '8px'
                                    }}>
                                        {[
                                            { label: 'Today', time: '7pm', selected: true },
                                            { label: 'Tomorrow', time: '6pm', selected: false },
                                            { label: 'Sat', time: '3pm', selected: false }
                                        ].map((slot, index) => (
                                            <div key={index} style={{
                                                backgroundColor: slot.selected ? '#E65D25' : 'rgba(255,255,255,0.1)',
                                                padding: '8px',
                                                borderRadius: '10px',
                                                textAlign: 'center',
                                                fontSize: '0.65rem',
                                                cursor: 'pointer',
                                                color: 'white'
                                            }}>
                                                <div style={{ fontWeight: 600 }}>{slot.label}</div>
                                                <div>{slot.time}</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </IPhoneMockup>
                    </div>
                </div>
            </section>

            <section style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="split-section">
                        <video
                            src="https://res.cloudinary.com/df1qocyat/video/upload/v1769828458/Untitled_design_2_vehrbs.mp4"
                            autoPlay
                            muted
                            loop
                            playsInline
                            style={{
                                width: '100%',
                                height: '600px',
                                objectFit: 'cover',
                                borderRadius: 'var(--radius-card)',
                                filter: 'sepia(20%)'
                            }}
                        />
                        <div className="mission-content">
                            <span style={{
                                display: 'inline-block',
                                color: 'var(--color-surface-dark)',
                                fontWeight: 700,
                                fontSize: '0.9rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.05em',
                                marginBottom: '16px'
                            }}>Our Mission</span>
                            <h2 style={{
                                fontSize: '3rem',
                                marginBottom: '24px',
                                color: 'var(--color-surface-dark)',
                                fontWeight: 700,
                                letterSpacing: '-0.02em',
                                lineHeight: 1.1
                            }}>Protecting Human Connection.</h2>
                            <p style={{
                                marginBottom: '24px',
                                fontSize: '1.125rem',
                                color: 'var(--color-text-muted)',
                                lineHeight: 1.6
                            }}>
                                Naseeb was created in response to the exhaustion of modern dating platforms. We believe AI shouldn't replace human connection, but protect it.
                            </p>
                            <p style={{
                                fontSize: '1.125rem',
                                color: 'var(--color-text-muted)',
                                lineHeight: 1.6
                            }}>
                                By removing the noise of infinite options, we make space for sincerity, faith, and the possibility of building a life together.
                            </p>
                            <Link to="/why-naseeb" style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '12px',
                                backgroundColor: 'var(--color-surface-dark)',
                                color: 'var(--color-white)',
                                padding: '18px 40px',
                                borderRadius: 'var(--radius-button)',
                                fontWeight: 600,
                                textDecoration: 'none',
                                marginTop: '32px',
                                transition: 'transform 0.2s ease'
                            }}>
                                Learn More
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <section style={{ padding: '100px 0', backgroundColor: '#000' }}>
                <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <h2 style={{
                        fontSize: '3rem',
                        color: '#fff',
                        marginBottom: '40px',
                        fontWeight: 700,
                        textAlign: 'center'
                    }}>Have Questions For Naseeb?</h2>
                    <div style={{ width: '100%', maxWidth: '400px' }}>
                        <NaseebChatbot />
                    </div>
                </div>
            </section>
        </>
    );
};

export default HomePage;
