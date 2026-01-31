import React from 'react';

const BetaLaunchSection = () => {
    return (
        <section style={{ padding: '100px 0', backgroundColor: 'var(--color-bg)' }}>
            <div className="container">
                <div className="split-section">
                    <div style={{ maxWidth: '480px' }}>

                        <h2 style={{
                            fontSize: '3rem',
                            marginBottom: '24px',
                            color: 'var(--color-surface-dark)',
                            fontWeight: 700,
                            letterSpacing: '-0.02em',
                            lineHeight: 1.1
                        }}>The First Chapter</h2>
                        <p style={{
                            marginBottom: '32px',
                            fontSize: '1.125rem',
                            color: 'var(--color-text-muted)',
                            lineHeight: 1.6
                        }}>
                            Naseeb is launching in New York City with a curated and small beta. Sign up now to help shape a more intentional beginning.
                        </p>

                        <div style={{
                            backgroundColor: 'white',
                            padding: '32px',
                            borderRadius: '24px',
                            boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
                        }}>
                            <div style={{ marginBottom: '20px' }}>
                                <label style={{
                                    display: 'block',
                                    marginBottom: '8px',
                                    fontWeight: 600,
                                    color: 'var(--color-surface-dark)',
                                    fontSize: '0.9rem'
                                }}>Full Name</label>
                                <input
                                    type="text"
                                    placeholder="e.g. Sara Ahmed"
                                    style={{
                                        width: '100%',
                                        padding: '16px',
                                        borderRadius: '12px',
                                        border: '1px solid #E5E5E5',
                                        fontSize: '1rem',
                                        fontFamily: 'inherit',
                                        boxSizing: 'border-box'
                                    }}
                                />
                            </div>
                            <div style={{ marginBottom: '24px' }}>
                                <label style={{
                                    display: 'block',
                                    marginBottom: '8px',
                                    fontWeight: 600,
                                    color: 'var(--color-surface-dark)',
                                    fontSize: '0.9rem'
                                }}>Email Address</label>
                                <input
                                    type="email"
                                    placeholder="name@example.com"
                                    style={{
                                        width: '100%',
                                        padding: '16px',
                                        borderRadius: '12px',
                                        border: '1px solid #E5E5E5',
                                        fontSize: '1rem',
                                        fontFamily: 'inherit',
                                        boxSizing: 'border-box'
                                    }}
                                />
                            </div>
                            <button style={{
                                width: '100%',
                                backgroundColor: 'var(--color-accent)',
                                color: 'white',
                                border: 'none',
                                padding: '18px',
                                borderRadius: '100px',
                                fontSize: '1rem',
                                fontWeight: 600,
                                cursor: 'pointer',
                                transition: 'transform 0.2s ease'
                            }}>
                                Find Your Naseeb
                            </button>

                        </div>
                    </div>

                    <div style={{
                        height: '600px',
                        backgroundImage: 'url(https://res.cloudinary.com/df1qocyat/image/upload/v1769830804/i_want_the_text_to_say_naseeb_nyc_beta_launch_7kxxmqo2k1kxezgpdcf9_0_ejfpju.png)',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        borderRadius: '32px'
                    }}></div>
                </div>
            </div>
        </section>
    );
};

export default BetaLaunchSection;
