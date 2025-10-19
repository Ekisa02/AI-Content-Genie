import React from 'react';
import { CONTENT_TYPES, TONES } from '../constants';
import type { ContentType, Tone } from '../types';

interface ConfigPanelProps {
  contentType: ContentType;
  setContentType: (type: ContentType) => void;
  tone: Tone;
  setTone: (tone: Tone) => void;
  isDisabled: boolean;
}

const CustomSelect: React.FC<{
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  isDisabled: boolean;
}> = ({ label, value, onChange, options, isDisabled }) => (
  <div className="flex flex-col">
    <label className="mb-2 text-sm font-medium text-gray-400">{label}</label>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      disabled={isDisabled}
      className="bg-gray-700 border border-gray-600 text-white text-sm rounded-lg focus:ring-purple-500 focus:border-purple-500 block w-full p-2.5 transition"
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  </div>
);


export const ConfigPanel: React.FC<ConfigPanelProps> = ({ contentType, setContentType, tone, setTone, isDisabled }) => {
  const handleContentTypeChange = (value: string) => {
    const selected = CONTENT_TYPES.find(t => t.value === value);
    if (selected) setContentType(selected);
  }

  const handleToneChange = (value: string) => {
    const selected = TONES.find(t => t.value === value);
    if (selected) setTone(selected);
  }
  
  const isImageMode = contentType.value === 'image';

  return (
    <div className={`grid grid-cols-1 ${isImageMode ? '' : 'md:grid-cols-2'} gap-4`}>
      <CustomSelect
        label="Content Type"
        value={contentType.value}
        onChange={handleContentTypeChange}
        options={CONTENT_TYPES}
        isDisabled={isDisabled}
      />
      {!isImageMode && (
        <CustomSelect
          label="Tone of Voice"
          value={tone.value}
          onChange={handleToneChange}
          options={TONES}
          isDisabled={isDisabled}
        />
      )}
    </div>
  );
};
