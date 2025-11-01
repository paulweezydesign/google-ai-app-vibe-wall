import React, { useState, useCallback, useEffect } from 'react';
import PromptForm from './components/PromptForm';
import ImageGrid from './components/ImageGrid';
import ImageModal from './components/ImageModal';
import Loader from './components/Loader';
import ViewSwitcher from './components/ViewSwitcher';
import CollectionGrid from './components/CollectionGrid';
import { generateWallpapers } from './services/geminiService';
import { AspectRatio, GeneratedImage } from './types';

const Header: React.FC = () => (
    <header className="text-center p-4 md:p-6 bg-gray-900/80 backdrop-blur-sm sticky top-0 z-20">
        <h1 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
            VibeWall
        </h1>
        <p className="text-gray-400 mt-1">AI-Powered Wallpaper Generator</p>
    </header>
);

const App: React.FC = () => {
    const [prompt, setPrompt] = useState<string>('rainy cyberpunk lo-fi');
    const [aspectRatio, setAspectRatio] = useState<AspectRatio>('9:16');
    const [images, setImages] = useState<GeneratedImage[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [selectedImage, setSelectedImage] = useState<{
        image: GeneratedImage;
        source: 'generator' | 'collection';
    } | null>(null);
    const [collection, setCollection] = useState<GeneratedImage[]>([]);
    const [viewMode, setViewMode] = useState<'generator' | 'collection'>('generator');

    useEffect(() => {
        try {
            const savedCollection = localStorage.getItem('vibewall-collection');
            if (savedCollection) {
                setCollection(JSON.parse(savedCollection));
            }
        } catch (e) {
            console.error('Failed to load collection from localStorage', e);
            // In case of parsing error, clear the corrupted data
            localStorage.removeItem('vibewall-collection');
        }
    }, []);

    useEffect(() => {
        try {
            localStorage.setItem('vibewall-collection', JSON.stringify(collection));
        } catch (e) {
            console.error('Failed to save collection to localStorage', e);
        }
    }, [collection]);

    const handleGenerate = useCallback(async (currentPrompt: string, currentRatio: AspectRatio) => {
        if (!currentPrompt || isLoading) return;

        setIsLoading(true);
        setError(null);
        setImages([]);

        try {
            const imageUrls = await generateWallpapers(currentPrompt, currentRatio);
            const generatedImages = imageUrls.map((url, index) => ({
                id: `${Date.now()}-${index}`,
                url,
            }));
            setImages(generatedImages);
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('An unexpected error occurred.');
            }
        } finally {
            setIsLoading(false);
        }
    }, [isLoading]);

    const handleRemix = useCallback(() => {
        if (selectedImage?.source === 'generator') {
            setSelectedImage(null);
            setTimeout(() => handleGenerate(prompt, aspectRatio), 100);
        }
    }, [selectedImage, prompt, aspectRatio, handleGenerate]);
    
    const addToCollection = useCallback((image: GeneratedImage) => {
        if (!collection.some(item => item.id === image.id)) {
            setCollection(prev => [image, ...prev]);
        }
    }, [collection]);

    const removeFromCollection = useCallback((imageId: string) => {
        setCollection(prev => prev.filter(item => item.id !== imageId));
        if (selectedImage?.image.id === imageId) {
            setSelectedImage(null);
        }
    }, [selectedImage]);

    const isImageInCollection = useCallback((imageId: string): boolean => {
        return collection.some(item => item.id === imageId);
    }, [collection]);

    return (
        <div className="min-h-screen bg-gray-900 text-white flex flex-col">
            <Header />
            <main className="flex-grow container mx-auto px-4 pb-40">
                <ViewSwitcher
                    viewMode={viewMode}
                    setViewMode={setViewMode}
                    collectionCount={collection.length}
                />

                {error && (
                    <div className="bg-red-900/50 border border-red-700 text-red-200 px-4 py-3 rounded-lg relative my-4" role="alert">
                        <strong className="font-bold">Error: </strong>
                        <span className="block sm:inline">{error}</span>
                    </div>
                )}
                
                {viewMode === 'generator' && (
                    <>
                        {images.length === 0 && !isLoading && (
                            <div className="flex items-center justify-center h-full min-h-[50vh]">
                                <div className="text-center text-gray-500">
                                    <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                    <p className="mt-2 text-lg">Describe your vibe to generate wallpapers.</p>
                                </div>
                            </div>
                        )}
                        <ImageGrid images={images} onImageSelect={(image) => setSelectedImage({ image, source: 'generator' })} />
                    </>
                )}
                
                {viewMode === 'collection' && (
                    <CollectionGrid images={collection} onImageSelect={(image) => setSelectedImage({ image, source: 'collection' })} />
                )}
            </main>

            {viewMode === 'generator' && (
                 <PromptForm
                    prompt={prompt}
                    setPrompt={setPrompt}
                    aspectRatio={aspectRatio}
                    setAspectRatio={setAspectRatio}
                    onGenerate={() => handleGenerate(prompt, aspectRatio)}
                    isLoading={isLoading}
                />
            )}

            {isLoading && <Loader />}
            
            {selectedImage && (
                <ImageModal
                    image={selectedImage.image}
                    source={selectedImage.source}
                    onClose={() => setSelectedImage(null)}
                    onRemix={handleRemix}
                    onAddToCollection={addToCollection}
                    onRemoveFromCollection={removeFromCollection}
                    isInCollection={isImageInCollection(selectedImage.image.id)}
                />
            )}
        </div>
    );
};

export default App;
