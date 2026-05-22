import React, { useState } from 'react';
import { User, Lock, Eye, EyeOff, KeyRound, Loader2, ArrowRight } from 'lucide-react';

export default function AdminLogin({ onLoginSuccess }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        const cleanUser = username.trim();
        const cleanPass = password.trim();

        if (!cleanUser || !cleanPass) {
            setError('Please fill in all fields.');
            return;
        }

        setIsLoading(true);

        // Simulate login API call
        setTimeout(() => {
            setIsLoading(false);
            const normalizedUser = cleanUser.toLowerCase();
            if (
                (normalizedUser === 'admin' || normalizedUser === 'fuelview1' || normalizedUser === 'flueview1')
                && cleanPass === 'admin123'
            ) {
                setSuccess(true);
                if (onLoginSuccess) {
                    setTimeout(() => onLoginSuccess(cleanUser), 800);
                }
            } else {
                setError('Invalid username or password. Please try again.');
            }
        }, 1500);
    };

    const handleForgotPassword = (e) => {
        e.preventDefault();
        alert('Password reset instructions have been sent to your registered email.');
    };

    return (
        <div className="relative min-h-screen w-full flex items-center justify-center md:justify-start px-6 md:px-16 lg:px-24 xl:px-32 overflow-hidden font-sans">
            {/* Background Image - Clean and Raw with no filter/overlay */}
            <div
                className="absolute inset-0 bg-[url('/admin_login_image.jpg')] bg-cover bg-center bg-no-repeat"
                aria-hidden="true"
            />

            {/* Main Glassmorphic Login Container */}
            <div className="relative w-full max-w-md z-10">
                <div className="backdrop-blur-xl bg-slate-900/45 border border-white/10 rounded-3xl p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] hover:border-white/20 transition-all duration-500 group">

                    {/* Logo & Header */}
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-gradient-to-tr from-cyan-500/20 to-blue-600/20 border border-cyan-500/30 mb-4 shadow-[0_0_20px_rgba(6,182,212,0.15)] group-hover:scale-105 transition-transform duration-300">
                            <KeyRound className="w-8 h-8 text-cyan-400" />
                        </div>
                        <h1 className="text-3xl font-bold tracking-tight text-white bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-300">
                            FuelTracks
                        </h1>
                        <p className="text-sm text-slate-300 mt-2 font-medium">
                            Administrator Control Panel
                        </p>
                    </div>

                    {/* Alert Message Box */}
                    {error && (
                        <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 backdrop-blur-md text-red-200 text-sm flex items-start gap-2.5 animate-fadeIn">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5 shrink-0" />
                            <span>{error}</span>
                        </div>
                    )}

                    {success && (
                        <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 backdrop-blur-md text-emerald-200 text-sm flex items-start gap-2.5 animate-fadeIn">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                            <span>Authenticated successfully! Redirecting...</span>
                        </div>
                    )}

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Username Input Field */}
                        <div className="space-y-2">
                            <label htmlFor="username" className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                                Username
                            </label>
                            <div className="relative group/input">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within/input:text-cyan-400 transition-colors">
                                    <User className="w-5 h-5" />
                                </div>
                                <input
                                    id="username"
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    placeholder="Enter admin username"
                                    className="block w-full pl-11 pr-4 py-3 bg-slate-950/40 hover:bg-slate-950/60 focus:bg-slate-950/80 border border-white/10 focus:border-cyan-500/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 transition-all duration-300"
                                    disabled={isLoading || success}
                                />
                            </div>
                        </div>

                        {/* Password Input Field */}
                        <div className="space-y-2">
                            <div className="flex justify-between items-center">
                                <label htmlFor="password" className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                                    Password
                                </label>
                            </div>
                            <div className="relative group/input">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within/input:text-cyan-400 transition-colors">
                                    <Lock className="w-5 h-5" />
                                </div>
                                <input
                                    id="password"
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter password"
                                    className="block w-full pl-11 pr-12 py-3 bg-slate-950/40 hover:bg-slate-950/60 focus:bg-slate-950/80 border border-white/10 focus:border-cyan-500/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 transition-all duration-300"
                                    disabled={isLoading || success}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-white transition-colors"
                                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                                    disabled={isLoading || success}
                                >
                                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                            </div>
                        </div>

                        {/* Remember Me and Forgot Password Container */}
                        <div className="flex items-center justify-between text-sm">
                            <label className="flex items-center gap-2 cursor-pointer select-none text-slate-300 hover:text-white transition-colors">
                                <input
                                    type="checkbox"
                                    checked={rememberMe}
                                    onChange={(e) => setRememberMe(e.target.checked)}
                                    className="w-4 h-4 rounded border-white/10 bg-slate-950/50 text-cyan-500 focus:ring-0 focus:ring-offset-0 focus:outline-none cursor-pointer"
                                    disabled={isLoading || success}
                                />
                                <span>Remember me</span>
                            </label>

                            <a
                                href="#forgot-password"
                                onClick={handleForgotPassword}
                                className="text-cyan-400 hover:text-cyan-300 hover:underline font-medium transition-colors"
                            >
                                Forgot Password?
                            </a>
                        </div>

                        {/* Submit Login Button */}
                        <button
                            type="submit"
                            disabled={isLoading || success}
                            className="relative w-full py-3.5 px-5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold rounded-xl shadow-lg shadow-cyan-500/20 hover:shadow-cyan-400/30 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 active:scale-[0.98] overflow-hidden flex items-center justify-center gap-2"
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    <span>Verifying Session...</span>
                                </>
                            ) : success ? (
                                <span>Access Granted</span>
                            ) : (
                                <>
                                    <span>Sign In</span>
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
