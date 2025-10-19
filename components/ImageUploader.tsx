import React, { useState, useCallback, useMemo } from 'react';
import { PhotoIcon } from './icons/PhotoIcon';
import { XCircleIcon } from './icons/XCircleIcon';

interface ImageUploaderProps {
  onUpload: (file: File) => void;
  onRemove: () => void;
  imageFile: File | null;
  isDisabled: boolean;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onUpload, onRemove, imageFile, isDisabled }) => {
  const [isDragging, setIsDragging] = useState(false);
  
  const previewUrl = useMemo(() => {
    return imageFile ? URL.createObjectURL(imageFile) : null;
  }, [imageFile]);

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isDisabled) setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };
  
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault(); // This is necessary to allow dropping
    e.stopPropagation();
  };

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (isDisabled) return;

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      if(files[0].type.startsWith('image/')) {
        onUpload(files[0]);
      }
    }
  }, [onUpload, isDisabled]);
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
        if(files[0].type.startsWith('image/')) {
            onUpload(files[0]);
        }
    }
  };
  
  const handleRemoveClick = () => {
    onRemove();
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
  };

  return (
    <div className="mt-6">
      <label htmlFor="image-upload" className="mb-2 text-sm font-medium text-gray-400 block">Upload Image</label>
      {previewUrl ? (
        <div className="relative group">
            <img src={previewUrl} alt="Preview" className="w-full h-48 object-contain rounded-lg bg-gray-900" />
            <button
                onClick={handleRemoveClick}
                disabled={isDisabled}
                className="absolute top-2 right-2 p-1 bg-gray-900 bg-opacity-50 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-50"
                title="Remove Image"
            >
                <XCircleIcon className="w-6 h-6" />
            </button>
        </div>
      ) : (
        <div
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          className={`flex justify-center items-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer transition-colors ${isDragging ? 'border-purple-500 bg-gray-700' : 'border-gray-600 bg-gray-700/50 hover:bg-gray-700'}`}
        >
          <input id="image-upload" type="file" className="hidden" accept="image/*" onChange={handleFileChange} disabled={isDisabled} />
          <div className="flex flex-col items-center justify-center pt-5 pb-6 text-gray-400">
            <PhotoIcon className="w-10 h-10 mb-3" />
            <p className="mb-2 text-sm"><span className="font-semibold">Click to upload</span> or drag and drop</p>
            <p className="text-xs">PNG, JPG, GIF, WEBP</p>
          </div>
        </div>
      )}
    </div>
  );
};
