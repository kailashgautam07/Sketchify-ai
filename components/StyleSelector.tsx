
import React from 'react';
import { SKETCH_STYLES } from '../constants';
import { SketchStyle } from '../types';

interface StyleSelectorProps {
  selectedStyle: SketchStyle;
  onSelect: (style: SketchStyle) => void;
  disabled?: boolean;
}

const StyleSelector: React.FC<StyleSelectorProps> = ({ selectedStyle, onSelect, disabled }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      {SKETCH_STYLES.map((style) => (
        <button
          key={style.id}
          disabled={disabled}
          onClick={() => onSelect(style.id)}
          className={`p-4 rounded-xl border-2 transition-all duration-300 text-left flex flex-col items-start gap-2 ${
            selectedStyle === style.id
              ? 'border-indigo-600 bg-indigo-50 shadow-md ring-2 ring-indigo-200'
              : 'border-slate-200 bg-white hover:border-indigo-300 hover:bg-slate-50'
          } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
        >
          <div className={`p-2 rounded-lg ${selectedStyle === style.id ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
            <i className={`fas ${style.icon}`}></i>
          </div>
          <div>
            <h3 className={`font-semibold text-sm ${selectedStyle === style.id ? 'text-indigo-900' : 'text-slate-700'}`}>
              {style.name}
            </h3>
            <p className="text-xs text-slate-500 mt-1 line-clamp-2">
              {style.description}
            </p>
          </div>
        </button>
      ))}
    </div>
  );
};

export default StyleSelector;
