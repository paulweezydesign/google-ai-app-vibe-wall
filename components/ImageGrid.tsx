
import React from 'react';
import { GeneratedImage } from '../types';

interface ImageGridProps {
    images: GeneratedImage[];
    onImageSelect: (image: GeneratedImage) => void;
}

const ImageGrid: React.FC<ImageGridProps> = ({ images, onImageSelect }) => {
    if (images.length === 0) {
        return null;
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
                        alt="Generated wallpaper" 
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

export default ImageGrid;
