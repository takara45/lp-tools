import React, { useState } from 'react';
import { CloseIcon } from './icons';

interface HtmlImporterModalProps {
  onClose: () => void;
  onImport: (name: string, html: string) => void;
}

const HtmlImporterModal: React.FC<HtmlImporterModalProps> = ({ onClose, onImport }) => {
  const [htmlContent, setHtmlContent] = useState('');
  const [templateName, setTemplateName] = useState('');

  const handleImportClick = () => {
    if (!templateName.trim()) {
      alert('テンプレート名を入力してください。');
      return;
    }
    if (!htmlContent.trim()) {
      alert('HTMLコンテンツを入力してください。');
      return;
    }
    onImport(templateName, htmlContent);
  };

  return (
    <div 
      className="fixed inset-0 bg-gray-800 bg-opacity-75 flex items-center justify-center z-50"
      aria-modal="true"
      role="dialog"
    >
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl transform transition-all">
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <h3 className="font-semibold text-lg text-gray-800">HTMLから新規テンプレート作成</h3>
          <button onClick={onClose} className="p-1 rounded-md hover:bg-gray-100">
            <CloseIcon className="w-5 h-5 text-gray-600" />
            <span className="sr-only">閉じる</span>
          </button>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label htmlFor="template-name" className="block text-sm font-medium text-gray-700 mb-1">
              テンプレート名
            </label>
            <input
              id="template-name"
              type="text"
              value={templateName}
              onChange={(e) => setTemplateName(e.target.value)}
              placeholder="例：新しいキャンペーンLP"
              className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
          <div>
            <label htmlFor="html-content" className="block text-sm font-medium text-gray-700 mb-1">
              HTMLコンテンツ
            </label>
            <textarea
              id="html-content"
              value={htmlContent}
              onChange={(e) => setHtmlContent(e.target.value)}
              rows={15}
              placeholder="ここにHTMLコードを貼り付けてください..."
              className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 font-mono text-sm"
            />
          </div>
        </div>
        <div className="px-6 py-3 bg-gray-50 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            キャンセル
          </button>
          <button
            onClick={handleImportClick}
            className="px-4 py-2 bg-indigo-600 border border-transparent rounded-md text-sm font-medium text-white hover:bg-indigo-700"
          >
            インポート
          </button>
        </div>
      </div>
    </div>
  );
};

export default HtmlImporterModal;