import React, { useEffect } from 'react';
import { GeneratedImage } from '../types';

const DownloadIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
    </svg>
);

const RemixIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0011.664 0l3.181-3.183m-3.181-4.991v4.99" />
    </svg>
);

const CloseIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const SaveIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.5 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z" />
    </svg>
);

const RemoveIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
    </svg>
);

interface ImageModalProps {
    image: GeneratedImage;
    source: 'generator' | 'collection';
    onClose: () => void;
    onRemix: () => void;
    onAddToCollection: (image: GeneratedImage) => void;
    onRemoveFromCollection: (imageId: string) => void;
    isInCollection: boolean;
}

const ImageModal: React.FC<ImageModalProps> = ({ image, source, onClose, onRemix, onAddToCollection, onRemoveFromCollection, isInCollection }) => {
    
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [onClose]);

    return (
        <div 
            className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4"
            onClick={onClose}
        >
            <div 
                className="relative max-w-sm w-full h-auto max-h-[90vh] flex flex-col gap-4"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex-grow flex items-center justify-center">
                    <img 
                        src={image.url} 
                        alt="Selected wallpaper" 
                        className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                    />
                </div>

                <div className="flex-shrink-0 flex items-center justify-center gap-2 md:gap-4 flex-wrap">
                    <a
                        href={image.url}
                        download={`vibewall-${image.id}.jpg`}
                        className="flex items-center gap-2 bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                        <DownloadIcon className="w-5 h-5" />
                        Download
                    </a>
                    
                    {source === 'generator' && (
                        <button
                            onClick={onRemix}
                            className="flex items-center gap-2 bg-purple-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors"
                        >
                            <RemixIcon className="w-5 h-5" />
                            Remix
                        </button>
                    )}

                    {isInCollection ? (
                         <button
                            onClick={() => onRemoveFromCollection(image.id)}
                            className="flex items-center gap-2 bg-red-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-red-700 transition-colors"
                        >
                            <RemoveIcon className="w-5 h-5" />
                            Remove
                        </button>
                    ) : (
                        <button
                            onClick={() => onAddToCollection(image)}
                            className="flex items-center gap-2 bg-green-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-green-700 transition-colors"
                        >
                            <SaveIcon className="w-5 h-5" />
                            Save
                        </button>
                    )}
                </div>
                 <button
                    onClick={onClose}
                    className="absolute top-0 right-0 -mt-2 -mr-2 md:-mt-4 md:-mr-4 bg-gray-800 rounded-full p-2 text-white hover:bg-gray-700 transition-colors"
                    aria-label="Close"
                >
                    <CloseIcon className="w-6 h-6" />
                </button>
            </div>
        </div>
    );
};

export default ImageModal;
