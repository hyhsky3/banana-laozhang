import React, { useRef, useState } from 'react';
import { Sparkles, X, Plus, ZoomIn } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const GenerationForm = ({ prompt, setPrompt, images, setImages, onGenerate, loading }) => {
    const fileInputRef = useRef(null);
    const [zoomedImage, setZoomedImage] = useState(null);

    const handleFileSelect = (e) => {
        const files = Array.from(e.target.files);

        files.forEach(file => {
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    const base64Data = e.target.result.split(',')[1]; // Remove data:image/xxx;base64,
                    setImages(prev => [...prev, {
                        id: Date.now() + Math.random(),
                        data: base64Data,
                        mimeType: file.type,
                        preview: e.target.result
                    }]);
                };
                reader.readAsDataURL(file);
            }
        });
    };

    const removeImage = (id) => {
        setImages(prev => prev.filter(img => img.id !== id));
    };

    return (
        <>
            <div className="space-y-4">
                {/* Image Upload Area */}
                <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                    <AnimatePresence>
                        {images.map(img => (
                            <motion.div
                                key={img.id}
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0, opacity: 0 }}
                                className="relative shrink-0 w-20 h-20 rounded-xl overflow-hidden group border border-white/10 cursor-pointer"
                                onClick={() => setZoomedImage(img.preview)}
                            >
                                <img src={img.preview} alt="Upload" className="w-full h-full object-cover" />

                                {/* Hover overlay */}
                                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <ZoomIn size={20} className="text-white" />
                                </div>

                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        removeImage(img.id);
                                    }}
                                    className="absolute top-1 right-1 p-1 bg-black/70 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity z-10"
                                >
                                    <X size={12} />
                                </button>
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    <button
                        onClick={() => fileInputRef.current?.click()}
                        className="shrink-0 w-20 h-20 rounded-xl border-2 border-dashed border-white/10 flex flex-col items-center justify-center text-gray-400 hover:border-brand-500 hover:text-brand-500 transition-colors bg-dark-800/50"
                    >
                        <Plus size={24} />
                        <span className="text-xs mt-1">加图</span>
                    </button>
                </div>
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileSelect}
                    multiple
                    accept="image/*"
                    className="hidden"
                />

                {/* Text Input */}
                <div className="relative">
                    <textarea
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="输入画面描述... (例如：赛博朋克风格的未来城市，霓虹灯光，高清细节)"
                        className="w-full h-32 bg-dark-800/50 border border-white/10 rounded-2xl p-4 pr-12 text-white placeholder-gray-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all resize-none"
                    />
                    <div className="absolute bottom-4 right-4 text-xs text-gray-500">
                        {prompt.length} 字符
                    </div>
                </div>

                {/* Generate Button */}
                <button
                    onClick={onGenerate}
                    disabled={loading || (!prompt && images.length === 0)}
                    className={`
            w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all duration-300
            ${loading || (!prompt && images.length === 0)
                            ? 'bg-dark-700 text-gray-500 cursor-not-allowed'
                            : 'bg-gradient-to-r from-brand-600 to-blue-600 hover:from-brand-500 hover:to-blue-500 shadow-lg shadow-brand-600/25 text-white transform hover:scale-[1.02]'}
          `}
                >
                    {loading ? (
                        <>
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            <span>生成中...</span>
                        </>
                    ) : (
                        <>
                            <Sparkles size={20} />
                            <span>立即生成</span>
                        </>
                    )}
                </button>
            </div>

            {/* Zoom Modal for Uploaded Images */}
            <AnimatePresence>
                {zoomedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
                        onClick={() => setZoomedImage(null)}
                    >
                        <motion.button
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all z-10"
                            onClick={() => setZoomedImage(null)}
                        >
                            <X size={24} />
                        </motion.button>

                        <motion.img
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            src={zoomedImage}
                            alt="Zoomed Upload Preview"
                            className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default GenerationForm;
