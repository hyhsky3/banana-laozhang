import React, { useState, useEffect } from 'react';
import { Lock, Eye, EyeOff } from 'lucide-react';

const CORRECT_PASSWORD = import.meta.env.VITE_ACCESS_PASSWORD || '0760';
const PASSWORD_KEY = 'nano_banana_authenticated';

function PasswordProtection({ onAuthenticated }) {
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [isShaking, setIsShaking] = useState(false);

    useEffect(() => {
        // Check if already authenticated
        const isAuth = sessionStorage.getItem(PASSWORD_KEY);
        if (isAuth === 'true') {
            onAuthenticated();
        }
    }, [onAuthenticated]);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (password === CORRECT_PASSWORD) {
            sessionStorage.setItem(PASSWORD_KEY, 'true');
            onAuthenticated();
        } else {
            setError('密码错误，请重试');
            setIsShaking(true);
            setTimeout(() => {
                setIsShaking(false);
                setError('');
            }, 500);
            setPassword('');
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-dark-900/95 backdrop-blur-sm">
            {/* Background Gradients */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-brand-600/15 rounded-full blur-[120px]" />
                <div className="absolute bottom-1/4 right-1/3 w-[600px] h-[600px] bg-blue-600/15 rounded-full blur-[120px]" />
            </div>

            <div
                className={`relative z-10 bg-dark-800/80 backdrop-blur-xl border border-dark-700/50 rounded-2xl shadow-2xl p-8 w-full max-w-md mx-4 ${isShaking ? 'animate-shake' : ''
                    }`}
                style={{
                    animation: isShaking ? 'shake 0.5s' : 'none'
                }}
            >
                {/* Icon */}
                <div className="flex justify-center mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-brand-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-brand-500/30">
                        <Lock className="text-white" size={32} />
                    </div>
                </div>

                {/* Welcome Text */}
                <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold mb-2 bg-gradient-to-r from-brand-400 to-blue-400 bg-clip-text text-transparent">
                        亲爱的原始股东
                    </h2>
                    <p className="text-gray-400 text-sm">欢迎回家，请输入密码</p>
                </div>

                {/* Password Form */}
                <form onSubmit={handleSubmit}>
                    <div className="relative mb-6">
                        <input
                            type={showPassword ? 'text' : 'password'}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="请输入密码"
                            className="w-full px-4 py-3 bg-dark-700/50 border border-dark-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 transition-all"
                            autoFocus
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
                        >
                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm text-center">
                            {error}
                        </div>
                    )}

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full py-3 bg-gradient-to-r from-brand-500 to-blue-600 text-white font-medium rounded-xl hover:from-brand-600 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-brand-500/50 transition-all shadow-lg shadow-brand-500/20 hover:shadow-brand-500/40"
                    >
                        进入
                    </button>
                </form>

                {/* Footer */}
                <div className="mt-6 text-center text-xs text-gray-500">
                    Nano Banana Pro · AI 创意工坊
                </div>
            </div>

            <style jsx>{`
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    10%, 30%, 50%, 70%, 90% { transform: translateX(-10px); }
                    20%, 40%, 60%, 80% { transform: translateX(10px); }
                }
            `}</style>
        </div>
    );
}

export default PasswordProtection;
