import React from 'react';
import { GeneratedImage } from '../types';

interface CollectionGridProps {
    images: GeneratedImage[];
    onImageSelect: (image: GeneratedImage) => void;
}

const CollectionGrid: React.FC<CollectionGridProps> = ({ images, onImageSelect }) => {
    if (images.length === 0) {
        return (
             <div className="flex items-center justify-center h-full min-h-[50vh]">
                <div className="text-center text-gray-500">
                    <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    <p className="mt-2 text-lg">Your collection is empty.</p>
                    <p className="text-sm">Save generated wallpapers to see them here.</p>
                </div>
            </div>
        );
    }
    
    return (
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {images.map((image) => (
                <div 
                    key={image.id}
                    className="aspect-[9/16] bg-gray-800 rounded-lg overflow-hidden cursor-pointer group relative shadow-lg transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-2xl"
                    onClick={() => onImageSelect(image)}
                >
                    <img 
                        src={image.url} 
                        alt="Saved wallpaper" 
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <p className="text-white font-semibold">View</p>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default CollectionGrid;
