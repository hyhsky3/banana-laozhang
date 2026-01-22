import React, { useState } from 'react';
import { Download, ZoomIn, X, Wand2, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ImageDisplay = ({ imageUrl, loading, error, onRefine }) => {
    const [isZoomed, setIsZoomed] = useState(false);
    const [refinePrompt, setRefinePrompt] = useState('');
    const [showRefineInput, setShowRefineInput] = useState(false);

    const handleDownload = () => {
        if (!imageUrl) return;
        const link = document.createElement('a');
        link.href = `data:image/png;base64,${imageUrl}`;
        link.download = `generated-${Date.now()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleRefine = () => {
        if (!refinePrompt.trim()) return;
        onRefine(refinePrompt);
        setRefinePrompt('');
        setShowRefineInput(false);
    };

    return (
        <>
            <div className="relative w-full h-full min-h-[500px] bg-dark-900 rounded-3xl overflow-visible border border-white/5 flex flex-col">
                {/* Image Display Area */}
                <div className="relative flex-1 flex items-center justify-center group">
                    <AnimatePresence mode="wait">
                        {loading ? (
                            <motion.div
                                key="loading"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="flex flex-col items-center gap-4"
                            >
                                <div className="w-16 h-16 border-4 border-brand-500/30 border-t-brand-500 rounded-full animate-spin"></div>
                                <p className="text-gray-400 animate-pulse">正在生成杰作...</p>
                            </motion.div>
                        ) : error ? (
                            <motion.div
                                key="error"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="text-center p-8 text-red-400 bg-red-500/10 rounded-xl"
                            >
                                <p className="font-semibold">生成失败</p>
                                <p className="text-sm mt-2 opacity-80">{error}</p>
                            </motion.div>
                        ) : imageUrl ? (
                            <motion.div
                                key="image"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="relative w-full h-full cursor-zoom-in p-4"
                                onClick={() => setIsZoomed(true)}
                            >
                                <img
                                    src={`data:image/png;base64,${imageUrl}`}
                                    alt="Generated Result"
                                    className="w-full h-full object-contain bg-black/50 backdrop-blur-sm rounded-xl"
                                />

                                {/* Overlay Actions */}
                                <div className="absolute bottom-6 right-6 flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setIsZoomed(true);
                                        }}
                                        className="p-3 bg-white/10 hover:bg-brand-500 backdrop-blur-md rounded-full text-white transition-all shadow-lg"
                                        title="放大查看"
                                    >
                                        <ZoomIn size={20} />
                                    </button>
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleDownload();
                                        }}
                                        className="p-3 bg-white/10 hover:bg-brand-500 backdrop-blur-md rounded-full text-white transition-all shadow-lg"
                                        title="下载图片"
                                    >
                                        <Download size={20} />
                                    </button>
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="empty"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="text-center text-gray-600"
                            >
                                <div className="w-24 h-24 mb-4 mx-auto rounded-full bg-dark-800 border border-white/5 flex items-center justify-center">
                                    <span className="text-4xl text-gray-700">✨</span>
                                </div>
                                <p>输入提示词开始创作</p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Refine Input Area */}
                {imageUrl && !loading && (
                    <div className="p-4 border-t border-white/5">
                        <AnimatePresence mode="wait">
                            {!showRefineInput ? (
                                <motion.button
                                    key="refine-button"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    onClick={() => setShowRefineInput(true)}
                                    className="w-full py-3 px-4 bg-dark-800/50 hover:bg-dark-700 border border-white/10 rounded-xl text-gray-300 hover:text-white transition-all flex items-center justify-center gap-2 group"
                                >
                                    <Wand2 size={18} className="group-hover:rotate-12 transition-transform" />
                                    <span>继续修改这张图片</span>
                                </motion.button>
                            ) : (
                                <motion.div
                                    key="refine-input"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="flex gap-2"
                                >
                                    <input
                                        type="text"
                                        value={refinePrompt}
                                        onChange={(e) => setRefinePrompt(e.target.value)}
                                        onKeyPress={(e) => e.key === 'Enter' && handleRefine()}
                                        placeholder="输入修改建议... (例如：添加蝴蝶、改成夜景)"
                                        className="flex-1 px-4 py-3 bg-dark-800/50 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
                                        autoFocus
                                    />
                                    <button
                                        onClick={handleRefine}
                                        disabled={!refinePrompt.trim()}
                                        className="px-4 py-3 bg-brand-600 hover:bg-brand-500 disabled:bg-dark-700 disabled:text-gray-500 rounded-xl text-white transition-all flex items-center gap-2"
                                    >
                                        <Send size={18} />
                                    </button>
                                    <button
                                        onClick={() => {
                                            setShowRefineInput(false);
                                            setRefinePrompt('');
                                        }}
                                        className="px-4 py-3 bg-dark-800/50 hover:bg-dark-700 border border-white/10 rounded-xl text-gray-400 hover:text-white transition-all"
                                    >
                                        <X size={18} />
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                )}
            </div>

            {/* Zoom Modal */}
            <AnimatePresence>
                {isZoomed && imageUrl && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
                        onClick={() => setIsZoomed(false)}
                    >
                        <motion.button
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all z-10"
                            onClick={() => setIsZoomed(false)}
                        >
                            <X size={24} />
                        </motion.button>

                        <motion.img
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            src={`data:image/png;base64,${imageUrl}`}
                            alt="Zoomed Preview"
                            className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default ImageDisplay;
