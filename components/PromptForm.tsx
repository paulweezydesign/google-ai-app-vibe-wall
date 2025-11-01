
import React from 'react';
import { AspectRatio, aspectRatios } from '../types';

interface PromptFormProps {
    prompt: string;
    setPrompt: (prompt: string) => void;
    aspectRatio: AspectRatio;
    setAspectRatio: (ratio: AspectRatio) => void;
    onGenerate: () => void;
    isLoading: boolean;
}

const SparklesIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M10.868 2.884c.321.64.321 1.415 0 2.055L7.83 10.43a.75.75 0 01-1.06 0L4.102 7.762a1.5 1.5 0 00-2.122 2.122l2.668 2.667a.75.75 0 010 1.06l-2.668 2.668a1.5 1.5 0 102.122 2.122l2.667-2.668a.75.75 0 011.06 0l2.668 2.668a1.5 1.5 0 102.122-2.122l-2.668-2.667a.75.75 0 010-1.06l2.668-2.668a1.5 1.5 0 00-2.122-2.122l-2.667 2.668a.75.75 0 01-1.06 0l-2.668-2.667c-.64-.64-.64-1.676 0-2.316l.192-.192a.75.75 0 011.06 0l2.5 2.5a.75.75 0 001.06 0l2.5-2.5a.75.75 0 011.06 0l.192.192z" clipRule="evenodd" />
    </svg>
);


const AspectRatioSelector: React.FC<{ selectedRatio: AspectRatio, onSelect: (ratio: AspectRatio) => void }> = ({ selectedRatio, onSelect }) => (
    <div className="flex items-center space-x-2 bg-gray-800 p-1 rounded-lg">
        {aspectRatios.map(ratio => (
            <button
                key={ratio}
                onClick={() => onSelect(ratio)}
                className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                    selectedRatio === ratio 
                        ? 'bg-purple-600 text-white' 
                        : 'text-gray-300 hover:bg-gray-700'
                }`}
            >
                {ratio}
            </button>
        ))}
    </div>
);

const PromptForm: React.FC<PromptFormProps> = ({ prompt, setPrompt, aspectRatio, setAspectRatio, onGenerate, isLoading }) => {
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onGenerate();
    };

    return (
        <footer className="fixed bottom-0 left-0 right-0 z-10 bg-gray-900/80 backdrop-blur-sm border-t border-gray-700">
            <div className="container mx-auto p-4">
                <div className="flex justify-center mb-3">
                    <AspectRatioSelector selectedRatio={aspectRatio} onSelect={setAspectRatio} />
                </div>
                <form onSubmit={handleSubmit} className="flex items-center space-x-2 md:space-x-4 bg-gray-800 p-2 rounded-xl shadow-lg">
                    <textarea
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="Describe your vibe..."
                        className="flex-grow bg-transparent text-white placeholder-gray-400 focus:outline-none resize-none p-2 h-10 min-h-[40px] max-h-24"
                        rows={1}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                onGenerate();
                            }
                        }}
                        disabled={isLoading}
                    />
                    <button
                        type="submit"
                        disabled={isLoading || !prompt}
                        className="flex-shrink-0 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg px-4 py-2 flex items-center justify-center transition-all duration-300 ease-in-out hover:from-purple-600 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 disabled:scale-100"
                    >
                        <SparklesIcon className="w-5 h-5 mr-0 md:mr-2" />
                        <span className="hidden md:inline">{isLoading ? 'Generating...' : 'Generate'}</span>
                    </button>
                </form>
            </div>
        </footer>
    );
};

export default PromptForm;
