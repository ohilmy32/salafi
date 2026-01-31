import React, { useState } from 'react';
import TypingText from './TypingText';
import SuggestionCard from './SuggestionCard';

const HeroSection = () => {

    return (
        <section className="p-12 pt-[140px] flex flex-col items-center justify-center relative overflow-hidden text-center"
            style={{
                backgroundColor: 'var(--bg-color)',
                minHeight: '90vh', // Ensure it covers most of the initial view
                borderRadius: '0 0 32px 32px', // Only round bottom
                boxShadow: '0 20px 40px rgba(0,0,0,0.15)'
            }}>

            {/* Aura Background */}
            <div className="aura-container" style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
                zIndex: 0,
                opacity: 0,
                animation: 'auraFadeIn 2s ease 1s forwards'
            }}>
                <div className="aura-blob blob-1" style={{
                    position: 'absolute',
                    borderRadius: '50%',
                    filter: 'blur(80px)', // Increased blur for smoother background
                    opacity: 0.6,
                    mixBlendMode: 'multiply',
                    animation: 'breathe 8s infinite alternate ease-in-out',
                    width: '60%',
                    height: '60%',
                    background: 'var(--aura-teal)',
                    top: '-10%',
                    left: '-10%',
                    animationDelay: '0s'
                }}></div>
                <div className="aura-blob blob-2" style={{
                    position: 'absolute',
                    borderRadius: '50%',
                    filter: 'blur(80px)',
                    opacity: 0.6,
                    mixBlendMode: 'multiply',
                    animation: 'breathe 8s infinite alternate ease-in-out',
                    width: '50%',
                    height: '50%',
                    background: 'var(--aura-peach)',
                    bottom: '-10%',
                    right: '-10%',
                    animationDelay: '-2s'
                }}></div>
                <div className="aura-blob blob-3" style={{
                    position: 'absolute',
                    borderRadius: '50%',
                    filter: 'blur(80px)',
                    opacity: 0.6,
                    mixBlendMode: 'multiply',
                    animation: 'breathe 8s infinite alternate ease-in-out',
                    width: '40%',
                    height: '40%',
                    background: 'var(--aura-purple)',
                    top: '20%',
                    right: '10%',
                    animationDelay: '-4s'
                }}></div>
            </div>

            {/* Main Content */}
            <div className="relative z-10 w-full max-w-[900px] flex flex-col items-center">
                <span className="prompt-label" style={{
                    display: 'block',
                    fontSize: '1.2rem',
                    color: 'var(--text-secondary)',
                    marginBottom: '16px',
                    fontWeight: 500,
                    letterSpacing: '-0.01em',
                    opacity: 0,
                    animation: 'fadeIn 1s ease 0.5s forwards'
                }}>Naseeb AI Matchmaker</span>

                <div className="hero-content-wrapper">
                    <span className="static-text">I seek a spouse who values</span>
                    <TypingText />
                </div>

                {/* Positioned relative to this container now, but using the absolute style from the component */}
                {/* SuggestionCard removed as per request */}
            </div>
        </section>
    );
};

export default HeroSection;
