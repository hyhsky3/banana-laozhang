import React, { useState } from 'react';
import { Lock, Zap, Eye, EyeOff } from 'lucide-react';

const PasswordProtection = ({ onAuthenticated }) => {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // 从环境变量获取密码（必须在 Cloudflare/Netlify/Vercel 中配置 VITE_APP_PASSWORD）
    const correctPassword = import.meta.env.VITE_APP_PASSWORD;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        // 模拟验证延迟
        await new Promise(resolve => setTimeout(resolve, 500));

        if (password === correctPassword) {
            onAuthenticated();
        } else {
            setError('密码错误，请重试');
            setPassword('');
        }
        setIsLoading(false);
    };

    return (
        <div className="min-h-screen bg-dark-900 flex items-center justify-center p-4">
            {/* Background Effects */}
            <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
                <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-brand-600/20 rounded-full blur-[120px] animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-600/15 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
            </div>

            {/* Floating Particles */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                {[...Array(20)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-1 h-1 bg-brand-400/30 rounded-full animate-float"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 5}s`,
                            animationDuration: `${3 + Math.random() * 4}s`
                        }}
                    />
                ))}
            </div>

            <div className="relative z-10 w-full max-w-md">
                {/* Logo & Title */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-brand-500 to-blue-600 rounded-2xl shadow-2xl shadow-brand-500/30 mb-6 transform hover:scale-105 transition-transform">
                        <Zap className="text-white fill-current" size={40} />
                    </div>
                    <h1 className="text-3xl font-bold text-white font-heading mb-2">
                        Nano Banana Pro
                    </h1>
                    <p className="text-gray-400 text-sm">
                        AI 创意工坊 · 请输入访问密码
                    </p>
                </div>

                {/* Password Form */}
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="glass-panel p-8 rounded-2xl border border-white/10 backdrop-blur-xl bg-dark-800/50">
                        <div className="space-y-4">
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                <Lock size={14} className="inline mr-2" />
                                访问密码
                            </label>
                            <div className="relative">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="请输入密码..."
                                    className="w-full px-4 py-3 bg-dark-700/50 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition-all pr-12"
                                    autoFocus
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                                >
                                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>

                            {error && (
                                <div className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-2 animate-shake">
                                    {error}
                                </div>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading || !password}
                            className="w-full mt-6 px-6 py-3 bg-gradient-to-r from-brand-500 to-blue-600 text-white font-medium rounded-xl shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                        >
                            {isLoading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                    </svg>
                                    验证中...
                                </span>
                            ) : (
                                '进入工坊'
                            )}
                        </button>
                    </div>
                </form>

                {/* Footer */}
                <p className="text-center text-gray-500 text-xs mt-8">
                    © 2026 Nano Banana Pro. Powered by AI.
                </p>
            </div>

            {/* Custom Animations */}
            <style>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.3; }
                    50% { transform: translateY(-20px) rotate(180deg); opacity: 0.8; }
                }
                .animate-float {
                    animation: float 4s ease-in-out infinite;
                }
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    25% { transform: translateX(-5px); }
                    75% { transform: translateX(5px); }
                }
                .animate-shake {
                    animation: shake 0.3s ease-in-out;
                }
            `}</style>
        </div>
    );
};

export default PasswordProtection;
