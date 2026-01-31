import React, { useState } from 'react';
import Navigation from '../components/Navigation';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Login submitted:', { email, password });
    };

    return (
        <>
            <Navigation />
            <main className="w-full max-w-[600px] rounded-[32px] p-12" style={{ backgroundColor: 'var(--card-cream)', minHeight: 'calc(100vh - 140px)' }}>
                <h1 className="text-5xl font-bold mb-8" style={{ color: 'var(--text-dark)' }}>Welcome Back</h1>
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    <div className="flex flex-col gap-2">
                        <label className="font-semibold" style={{ color: 'var(--text-dark)' }}>Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="p-4 rounded-2xl border-2 border-gray-200 text-base"
                            style={{ backgroundColor: 'white', color: 'var(--text-dark)' }}
                            placeholder="your@email.com"
                            required
                        />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="font-semibold" style={{ color: 'var(--text-dark)' }}>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="p-4 rounded-2xl border-2 border-gray-200 text-base"
                            style={{ backgroundColor: 'white', color: 'var(--text-dark)' }}
                            placeholder="••••••••"
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="p-4 rounded-2xl font-semibold text-white border-none cursor-pointer text-lg transition-transform duration-300 hover:scale-[1.02]"
                        style={{ backgroundColor: 'var(--accent-orange)' }}
                    >
                        Sign In
                    </button>
                </form>
            </main>
        </>
    );
};

export default LoginPage;
