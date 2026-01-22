import React, { useState } from 'react';
import { generateImage } from './services/api';
import GenerationForm from './components/GenerationForm';
import SettingsPanel from './components/SettingsPanel';
import ImageDisplay from './components/ImageDisplay';
import PasswordProtection from './components/PasswordProtection';

import { Zap } from 'lucide-react';

function App() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [prompt, setPrompt] = useState('');
    const [images, setImages] = useState([]); // [{id, data, mimeType, preview}]
    const [config, setConfig] = useState({
        imageSize: '1K',
        aspectRatio: '16:9'
    });

    const [resultImage, setResultImage] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleGenerate = async () => {
        try {
            setLoading(true);
            setError(null);
            setResultImage(null);

            const base64Result = await generateImage(
                prompt,
                images, // Pass array of {data, mimeType}
                config
            );

            setResultImage(base64Result);
        } catch (err) {
            console.error(err);
            setError(err.message || '生成请求失败，请检查网络或稍后重试');
        } finally {
            setLoading(false);
        }
    };

    const handleRefine = async (refinePrompt) => {
        try {
            setLoading(true);
            setError(null);

            // Use current result image as reference
            const refineImages = [{
                data: resultImage,
                mimeType: 'image/png'
            }];

            const base64Result = await generateImage(
                refinePrompt,
                refineImages,
                config
            );

            setResultImage(base64Result);
        } catch (err) {
            console.error(err);
            setError(err.message || '修改请求失败，请检查网络或稍后重试');
        } finally {
            setLoading(false);
        }
    };

    // Show password protection if not authenticated
    if (!isAuthenticated) {
        return <PasswordProtection onAuthenticated={() => setIsAuthenticated(true)} />;
    }

    return (
        <div className="min-h-screen bg-dark-900 text-white font-sans selection:bg-brand-500/30">
            {/* Background Gradients */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-600/10 rounded-full blur-[100px]" />
                <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[100px]" />
            </div>

            <div className="relative z-10 container mx-auto px-4 py-6 md:py-8 max-w-6xl min-h-screen flex flex-col">
                {/* Header */}
                <header className="flex items-center gap-3 mb-8">
                    <div className="w-10 h-10 bg-gradient-to-br from-brand-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-brand-500/20">
                        <Zap className="text-white fill-current" size={24} />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold font-heading tracking-tight">Nano Banana Pro</h1>
                        <p className="text-xs text-brand-400 font-medium tracking-wide uppercase">AI 创意工坊</p>
                    </div>
                </header>

                {/* Main Content */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 flex-1">

                    {/* Left Panel: Controls */}
                    <div className="lg:col-span-4 flex flex-col gap-4 md:gap-6 order-1 lg:order-1">
                        <GenerationForm
                            prompt={prompt}
                            setPrompt={setPrompt}
                            images={images}
                            setImages={setImages}
                            onGenerate={handleGenerate}
                            loading={loading}
                        />

                        <SettingsPanel
                            config={config}
                            setConfig={setConfig}
                        />
                    </div>

                    {/* Right Panel: Display */}
                    <div className="lg:col-span-8 min-h-[300px] md:min-h-[400px] lg:min-h-[500px] order-2 lg:order-2">
                        <ImageDisplay
                            imageUrl={resultImage}
                            loading={loading}
                            error={error}
                            onRefine={handleRefine}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default App;
