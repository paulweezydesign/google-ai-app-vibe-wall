import React from 'react';

interface ViewSwitcherProps {
    viewMode: 'generator' | 'collection';
    setViewMode: (mode: 'generator' | 'collection') => void;
    collectionCount: number;
}

const ViewSwitcher: React.FC<ViewSwitcherProps> = ({ viewMode, setViewMode, collectionCount }) => {
    const baseStyle = "px-4 py-2 text-sm font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-gray-900";
    const activeStyle = "bg-purple-600 text-white";
    const inactiveStyle = "text-gray-300 hover:bg-gray-700";

    return (
        <div className="flex justify-center my-4">
            <div className="flex items-center space-x-2 bg-gray-800 p-1 rounded-lg">
                <button
                    onClick={() => setViewMode('generator')}
                    className={`${baseStyle} ${viewMode === 'generator' ? activeStyle : inactiveStyle}`}
                    aria-pressed={viewMode === 'generator'}
                >
                    Generator
                </button>
                <button
                    onClick={() => setViewMode('collection')}
                    className={`${baseStyle} ${viewMode === 'collection' ? activeStyle : inactiveStyle} flex items-center gap-2`}
                    aria-pressed={viewMode === 'collection'}
                >
                    My Collection
                    {collectionCount > 0 && (
                         <span className="bg-pink-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                            {collectionCount}
                        </span>
                    )}
                </button>
            </div>
        </div>
    );
};

export default ViewSwitcher;
