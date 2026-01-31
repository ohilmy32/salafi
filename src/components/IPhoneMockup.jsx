import React from 'react';

const IPhoneMockup = ({ children }) => {
    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <div style={{
                width: '280px',
                height: '560px',
                background: 'linear-gradient(145deg, #333, #111)',
                borderRadius: '40px',
                padding: '8px',
                position: 'relative',
                boxShadow: '0 0 0 2px #444, 0 20px 60px rgba(0,0,0,0.3), inset 0 2px 6px rgba(255,255,255,0.05)'
            }}>
                <div style={{
                    position: 'absolute',
                    top: '8px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '120px',
                    height: '28px',
                    background: '#000',
                    borderRadius: '0 0 20px 20px',
                    zIndex: 20
                }}></div>
                <div style={{
                    width: '100%',
                    height: '100%',
                    background: '#000',
                    borderRadius: '32px',
                    overflow: 'hidden',
                    position: 'relative',
                    display: 'flex',
                    flexDirection: 'column'
                }}>
                    <div style={{
                        padding: '8px 20px 8px 20px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        color: 'white',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        background: '#000'
                    }}>
                        <div><span>9:41</span></div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <div style={{ display: 'flex', gap: '2px', alignItems: 'end' }}>
                                <div style={{ width: '3px', background: 'white', borderRadius: '1px', height: '3px' }}></div>
                                <div style={{ width: '3px', background: 'white', borderRadius: '1px', height: '5px' }}></div>
                                <div style={{ width: '3px', background: 'white', borderRadius: '1px', height: '7px' }}></div>
                            </div>
                            <div style={{
                                width: '18px',
                                height: '9px',
                                border: '1px solid white',
                                borderRadius: '2px',
                                position: 'relative'
                            }}>
                                <div style={{
                                    position: 'absolute',
                                    right: '-3px',
                                    top: '2px',
                                    width: '2px',
                                    height: '5px',
                                    background: 'white',
                                    borderRadius: '0 1px 1px 0'
                                }}></div>
                                <div style={{
                                    position: 'absolute',
                                    left: '1px',
                                    top: '1px',
                                    width: '13px',
                                    height: '5px',
                                    background: 'white',
                                    borderRadius: '1px'
                                }}></div>
                            </div>
                        </div>
                    </div>
                    {children}
                </div>
            </div>
        </div>
    );
};

export default IPhoneMockup;
