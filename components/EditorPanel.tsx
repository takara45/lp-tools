import React, { useState, useEffect, useRef } from 'react';
import { LPElement } from '../types';
import { PencilIcon, CloseIcon, CodeBracketIcon, EyeIcon, ArrowUpTrayIcon, SparklesIcon } from './icons';
import { elementToHtml } from '../lib/html-converter';
import AIGenerateModal from './AIGenerateModal';

interface EditorPanelProps {
  selectedElement: LPElement | null;
  onUpdateElement: (element: LPElement) => void;
  onUpdateElementAsHtml: (html: string, originalElement: LPElement) => void;
  onDeselect: () => void;
}

const EditorPanel: React.FC<EditorPanelProps> = ({ selectedElement, onUpdateElement, onUpdateElementAsHtml, onDeselect }) => {
  const [editMode, setEditMode] = useState<'visual' | 'html'>('visual');
  const [htmlContent, setHtmlContent] = useState('');
  const [isAIGenerateModalOpen, setIsAIGenerateModalOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (selectedElement) {
      setHtmlContent(elementToHtml(selectedElement, true));
      // If the selected element is simple text or image, stay in visual mode. Otherwise, switch to html.
      const isComplex = selectedElement.children && selectedElement.children.length > 0 && selectedElement.tag !== 'a';
      setEditMode('visual');
    }
  }, [selectedElement]);

  const handleHtmlBlur = () => {
      if (selectedElement && htmlContent !== elementToHtml(selectedElement, true)) {
          onUpdateElementAsHtml(htmlContent, selectedElement);
      }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0] && selectedElement) {
        const file = e.target.files[0];
        const reader = new FileReader();
        reader.onloadend = () => {
            onUpdateElement({ ...selectedElement, src: reader.result as string });
        };
        reader.readAsDataURL(file);
    }
  };

  const handleUploadClick = () => {
      fileInputRef.current?.click();
  };

  if (!selectedElement) {
    return (
      <div className="p-6 h-full flex flex-col items-center justify-center text-center text-gray-500">
        <PencilIcon className="w-12 h-12 mb-4 text-gray-400" />
        <h3 className="font-semibold text-lg text-gray-700">要素を選択してください</h3>
        <p className="text-sm">左側のプレビューからテキスト、画像、ボタンなどをクリックして編集を開始します。</p>
      </div>
    );
  }
  
  const hasVisualOptions = selectedElement.text !== undefined || selectedElement.tag === 'img' || selectedElement.href !== undefined;

  return (
    <div className="p-0">
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        <h3 className="font-semibold text-lg text-gray-800">要素の編集</h3>
        <button onClick={onDeselect} className="p-1 rounded-md hover:bg-gray-100">
          <CloseIcon className="w-5 h-5 text-gray-600" />
        </button>
      </div>
      <div className="border-b border-gray-200">
          <nav className="flex -mb-px">
              {hasVisualOptions && (
                 <button onClick={() => setEditMode('visual')} className={`flex items-center gap-2 py-3 px-4 text-sm font-medium border-b-2 ${editMode === 'visual' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                    <EyeIcon className="w-5 h-5"/>
                    ビジュアル
                </button>
              )}
              <button onClick={() => setEditMode('html')} className={`flex items-center gap-2 py-3 px-4 text-sm font-medium border-b-2 ${editMode === 'html' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                  <CodeBracketIcon className="w-5 h-5"/>
                  コード
              </button>
          </nav>
      </div>

      <div className="p-4 flex flex-col gap-6">
        {editMode === 'visual' && hasVisualOptions && (
          <>
            {selectedElement.text !== undefined && (
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label htmlFor="text-editor" className="block text-sm font-medium text-gray-700">
                    テキストコンテンツ
                  </label>
                  <button
                    onClick={() => setIsAIGenerateModalOpen(true)}
                    className="flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-800 font-medium"
                    title="AIでテキストを生成"
                  >
                    <SparklesIcon className="w-4 h-4" />
                    <span>AIで生成</span>
                  </button>
                </div>
                <textarea
                  id="text-editor"
                  value={selectedElement.text.replace(/<br\s*\/?>/gi, '\n')}
                  onChange={e => onUpdateElement({ ...selectedElement, text: e.target.value.replace(/\n/g, '<br>') })}
                  rows={5}
                  className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
            )}

            {selectedElement.tag === 'img' && selectedElement.src !== undefined && (
              <div>
                <label htmlFor="src-editor" className="block text-sm font-medium text-gray-700 mb-1">
                  画像URL
                </label>
                <input
                  id="src-editor"
                  type="text"
                  value={selectedElement.src}
                  onChange={e => onUpdateElement({ ...selectedElement, src: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                />
                 <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept="image/*"
                    className="hidden"
                />
                <button
                    onClick={handleUploadClick}
                    className="mt-2 w-full flex items-center justify-center gap-2 px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700"
                >
                    <ArrowUpTrayIcon className="w-5 h-5" />
                    <span>ファイルをアップロード</span>
                </button>
              </div>
            )}

            {selectedElement.href !== undefined && (
              <div>
                <label htmlFor="href-editor" className="block text-sm font-medium text-gray-700 mb-1">
                  リンク先 URL
                </label>
                <input
                  id="href-editor"
                  type="text"
                  value={selectedElement.href}
                  onChange={e => onUpdateElement({ ...selectedElement, href: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
            )}
          </>
        )}
        
        {editMode === 'html' && (
             <div>
                <label htmlFor="html-editor" className="block text-sm font-medium text-gray-700 mb-1">
                HTML コード
                </label>
                <textarea
                  id="html-editor"
                  value={htmlContent}
                  onChange={e => setHtmlContent(e.target.value)}
                  onBlur={handleHtmlBlur}
                  rows={15}
                  className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 font-mono text-sm"
                  placeholder="HTMLを編集..."
                />
                <p className="mt-2 text-xs text-gray-500">
                    注意：HTMLを直接編集すると、予期しないレイアウト崩れが発生する可能性があります。
                </p>
             </div>
        )}

        {editMode === 'visual' && !hasVisualOptions && (
            <div className="text-center text-gray-500 p-4 rounded-md bg-gray-50">
                <p className="text-sm">この要素には直接編集可能なプロパティがありません。<br/>「コード」タブからHTMLを直接編集してください。</p>
            </div>
        )}
      </div>

      {isAIGenerateModalOpen && selectedElement && (
        <AIGenerateModal
          onClose={() => setIsAIGenerateModalOpen(false)}
          onGenerate={(generatedText) => {
            onUpdateElement({ ...selectedElement, text: generatedText.replace(/\n/g, '<br>') });
          }}
          initialText={selectedElement.text?.replace(/<br\s*\/?>/gi, ' ') || ''}
        />
      )}
    </div>
  );
};

export default EditorPanel;