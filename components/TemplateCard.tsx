import React from 'react';
import { LPTemplate } from '../types';

interface TemplateCardProps {
  template: LPTemplate;
  onSelect: () => void;
}

const TemplateCard: React.FC<TemplateCardProps> = ({ template, onSelect }) => {
  return (
    <div className="group bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden cursor-pointer" onClick={onSelect}>
      <div className="relative">
        <img src={template.thumbnail} alt={template.name} className="w-full h-48 object-cover" />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
            <span className="text-white font-semibold bg-indigo-600 px-4 py-2 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300">このテンプレートを使用</span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-800">{template.name}</h3>
      </div>
    </div>
  );
};

export default TemplateCard;
