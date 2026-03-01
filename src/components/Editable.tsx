import React, { useState, useEffect } from 'react';
import { Edit2, Check, X, Image as ImageIcon } from 'lucide-react';

interface EditableTextProps {
  value: string;
  onSave: (newValue: string) => void;
  isAdmin: boolean;
  multiline?: boolean;
  className?: string;
}

export const EditableText: React.FC<EditableTextProps> = ({ value, onSave, isAdmin, multiline, className }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [tempValue, setTempValue] = useState(value);

  useEffect(() => {
    setTempValue(value);
  }, [value]);

  if (!isAdmin) {
    return <span className={className}>{value}</span>;
  }

  if (isEditing) {
    return (
      <div className="relative group">
        {multiline ? (
          <textarea
            className={`w-full p-2 border-2 border-golf-cyan rounded bg-white text-golf-dark focus:outline-none ${className}`}
            value={tempValue}
            onChange={(e) => setTempValue(e.target.value)}
            rows={4}
          />
        ) : (
          <input
            type="text"
            className={`w-full p-2 border-2 border-golf-cyan rounded bg-white text-golf-dark focus:outline-none ${className}`}
            value={tempValue}
            onChange={(e) => setTempValue(e.target.value)}
          />
        )}
        <div className="flex gap-2 mt-2">
          <button
            onClick={() => {
              onSave(tempValue);
              setIsEditing(false);
            }}
            className="p-1 bg-green-500 text-white rounded hover:bg-green-600"
          >
            <Check size={16} />
          </button>
          <button
            onClick={() => {
              setTempValue(value);
              setIsEditing(false);
            }}
            className="p-1 bg-red-500 text-white rounded hover:bg-red-600"
          >
            <X size={16} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <span className={`relative group ${className}`}>
      {value}
      <button
        onClick={() => setIsEditing(true)}
        className="absolute -top-2 -right-8 p-1 bg-golf-cyan text-white rounded opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <Edit2 size={12} />
      </button>
    </span>
  );
};

interface EditableImageProps {
  src: string;
  onSave: (newSrc: string) => void;
  isAdmin: boolean;
  className?: string;
  alt?: string;
}

export const EditableImage: React.FC<EditableImageProps> = ({ src, onSave, isAdmin, className, alt }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [tempSrc, setTempSrc] = useState(src);

  if (!isAdmin) {
    return <img src={src} alt={alt} className={className} referrerPolicy="no-referrer" />;
  }

  return (
    <div className="relative group">
      <img src={src} alt={alt} className={className} referrerPolicy="no-referrer" />
      <button
        onClick={() => setIsEditing(true)}
        className="absolute top-2 right-2 p-2 bg-golf-cyan text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
      >
        <ImageIcon size={20} />
      </button>

      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white p-6 rounded-xl shadow-2xl w-full max-w-md">
            <h3 className="text-xl font-bold mb-4">Update Image URL</h3>
            <input
              type="text"
              className="w-full p-3 border-2 border-gray-200 rounded-lg mb-4 focus:border-golf-cyan outline-none"
              placeholder="Enter image URL..."
              value={tempSrc}
              onChange={(e) => setTempSrc(e.target.value)}
            />
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  onSave(tempSrc);
                  setIsEditing(false);
                }}
                className="px-4 py-2 bg-golf-cyan text-white rounded-lg hover:bg-blue-600"
              >
                Save Image
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
