
import React from 'react';

const Loader: React.FC = () => {
    return (
        <div className="fixed inset-0 bg-gray-900/90 flex flex-col items-center justify-center z-50 backdrop-blur-sm">
            <div className="w-16 h-16 border-4 border-t-purple-500 border-gray-700 rounded-full animate-spin"></div>
            <p className="text-white text-lg mt-4 font-semibold">Generating your vibe...</p>
        </div>
    );
};

export default Loader;
