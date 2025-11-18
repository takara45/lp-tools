import React, { useState } from 'react';
import { LPTemplate } from '../types';
import TemplateCard from './TemplateCard';
import { LogoIcon, SearchIcon } from './icons';

interface TemplateLibraryProps {
  templates: LPTemplate[];
  onSelectTemplate: (template: LPTemplate) => void;
}

const TemplateLibrary: React.FC<TemplateLibraryProps> = ({ templates, onSelectTemplate }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTemplates = templates.filter(template =>
    template.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <LogoIcon className="h-8 w-8 text-indigo-600" />
            <h1 className="text-xl font-bold text-gray-900">LP tools</h1>
          </div>
        </div>
      </header>
      <main>
        <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-6 gap-4 flex-wrap">
            <h2 className="text-2xl font-semibold text-gray-800 flex-shrink-0">テンプレートライブラリ</h2>
            <div className="flex-grow flex items-center gap-4 justify-end">
              <div className="w-full max-w-sm">
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                    <SearchIcon className="w-5 h-5 text-gray-400" />
                  </span>
                  <input
                    type="text"
                    placeholder="テンプレートを検索..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                  />
                </div>
              </div>
            </div>
          </div>
          
          {filteredTemplates.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredTemplates.map((template) => (
                <TemplateCard key={template.id} template={template} onSelect={() => onSelectTemplate(template)} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 border-2 border-dashed border-gray-300 rounded-lg">
                <p className="text-gray-500">該当するテンプレートが見つかりませんでした。</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default TemplateLibrary;