import React from 'react';
import { Settings, Maximize, Smartphone, Monitor, Square, Layout } from 'lucide-react';
import { motion } from 'framer-motion';

const SettingsPanel = ({ config, setConfig }) => {
    const resolutions = [
        { value: '1K', label: '1K (标准)' },
        { value: '2K', label: '2K (高清)' },
        { value: '4K', label: '4K (超清)' },
    ];

    const ratios = [
        { value: '1:1', label: '1:1 方形', icon: Square },
        { value: '16:9', label: '16:9 横屏', icon: Monitor },
        { value: '9:16', label: '9:16 竖屏', icon: Smartphone },
        { value: '4:3', label: '4:3 标准', icon: Layout },
        { value: '3:4', label: '3:4 纵向', icon: Layout },
    ];

    return (
        <div className="bg-dark-800/50 backdrop-blur-lg border border-white/5 rounded-2xl p-6 space-y-6">
            <div className="flex items-center gap-2 text-brand-400 font-semibold mb-4">
                <Settings size={20} />
                <h2>生成设置</h2>
            </div>

            {/* Resolution Selection */}
            <div className="space-y-3">
                <label className="text-sm text-gray-400">分辨率</label>
                <div className="grid grid-cols-3 gap-3">
                    {resolutions.map((res) => (
                        <button
                            key={res.value}
                            onClick={() => setConfig({ ...config, imageSize: res.value })}
                            className={`
                px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200
                ${config.imageSize === res.value
                                    ? 'bg-brand-600 text-white shadow-lg shadow-brand-600/20'
                                    : 'bg-dark-700 text-gray-400 hover:bg-dark-600 hover:text-gray-200'}
              `}
                        >
                            {res.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Aspect Ratio Selection */}
            <div className="space-y-3">
                <label className="text-sm text-gray-400">图片比例</label>
                <div className="grid grid-cols-2 gap-2">
                    {ratios.map((ratio) => {
                        const Icon = ratio.icon;
                        return (
                            <button
                                key={ratio.value}
                                onClick={() => setConfig({ ...config, aspectRatio: ratio.value })}
                                className={`
                  flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
                  ${config.aspectRatio === ratio.value
                                        ? 'bg-brand-600 text-white shadow-lg shadow-brand-600/20'
                                        : 'bg-dark-700 text-gray-400 hover:bg-dark-600 hover:text-gray-200'}
                `}
                            >
                                <Icon size={16} />
                                {ratio.label}
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default SettingsPanel;
