import React, { useState, useCallback } from 'react';
import { LPTemplate, LPBlock, LPElement } from '../types';
import BlockRenderer from './BlockRenderer';
import EditorPanel from './EditorPanel';
import { LogoIcon, ArrowLeftIcon, DeviceMobileIcon, DeviceDesktopIcon, PublishIcon } from './icons';
import { parseHtmlFragmentToElement } from '../lib/parser';

interface LPEditorProps {
  template: LPTemplate;
  onBack: () => void;
}

const LPEditor: React.FC<LPEditorProps> = ({ template, onBack }) => {
  const [data, setData] = useState<LPTemplate>(template);
  const [selectedElement, setSelectedElement] = useState<LPElement | null>(null);
  const [isMobileView, setIsMobileView] = useState(false);

  const handleSelectElement = (element: LPElement) => {
    setSelectedElement(element);
  };

  const updateElementInData = (elements: LPElement[], updatedElement: LPElement): [LPElement[], boolean] => {
    let elementFound = false;
    const newElements = elements.map(element => {
      if (element.id === updatedElement.id) {
        elementFound = true;
        return updatedElement;
      }
      if (element.children && !elementFound) {
        const [updatedChildren, found] = updateElementInData(element.children, updatedElement);
        if (found) {
            elementFound = true;
            return { ...element, children: updatedChildren };
        }
      }
      return element;
    });
    return [newElements, elementFound];
  };

  const handleUpdateElement = useCallback((updatedElement: LPElement) => {
    const newData = JSON.parse(JSON.stringify(data));
    let elementFound = false;

    for (const block of newData.blocks) {
      if (block.children) {
        const [updatedChildren, found] = updateElementInData(block.children, updatedElement);
        if(found) {
            block.children = updatedChildren;
            elementFound = true;
            break;
        }
      }
    }

    if (elementFound) {
        setData(newData);
        setSelectedElement(updatedElement);
    }
  }, [data]);

  const handleUpdateElementAsHtml = useCallback((html: string, originalElement: LPElement) => {
    try {
        const newElement = parseHtmlFragmentToElement(html, originalElement.id, originalElement.tag);
        handleUpdateElement(newElement);
    } catch (error) {
        console.error("Failed to parse HTML fragment:", error);
        alert("HTMLの解析に失敗しました。");
    }
  }, [handleUpdateElement]);


  return (
    <div className="flex h-screen bg-gray-100">
      <div className="flex-grow flex flex-col">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 flex-shrink-0">
            <div className="flex items-center justify-between h-16 px-6">
                <div className="flex items-center gap-4">
                    <button onClick={onBack} className="p-2 rounded-md hover:bg-gray-100 transition-colors">
                        <ArrowLeftIcon className="w-5 h-5 text-gray-600"/>
                        <span className="sr-only">ライブラリに戻る</span>
                    </button>
                    <div className="w-px h-6 bg-gray-200"></div>
                    <div className="flex items-center gap-2">
                        <LogoIcon className="h-6 w-6 text-indigo-600"/>
                        <span className="font-semibold text-gray-700">{data.name}</span>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <button onClick={() => setIsMobileView(false)} className={`p-2 rounded-md ${!isMobileView ? 'bg-indigo-100 text-indigo-600' : 'hover:bg-gray-100'}`}>
                       <DeviceDesktopIcon className="w-5 h-5"/>
                    </button>
                    <button onClick={() => setIsMobileView(true)} className={`p-2 rounded-md ${isMobileView ? 'bg-indigo-100 text-indigo-600' : 'hover:bg-gray-100'}`}>
                        <DeviceMobileIcon className="w-5 h-5"/>
                    </button>
                </div>
                <div className="flex items-center">
                    <button className="flex items-center gap-2 bg-indigo-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
                        <PublishIcon className="w-5 h-5"/>
                        <span>公開</span>
                    </button>
                </div>
            </div>
        </header>

        {/* Preview */}
        <main className="flex-grow overflow-y-auto">
          <div className="my-8 mx-auto transition-all duration-300 ease-in-out" style={{ width: isMobileView ? '375px' : '100%' }}>
            <div className={`bg-white shadow-lg mx-auto ${isMobileView ? 'h-[667px] overflow-y-auto' : ''}`}>
                {data.blocks.map(block => (
                    <BlockRenderer 
                        key={block.id} 
                        block={block} 
                        onSelectElement={handleSelectElement} 
                        selectedElementId={selectedElement?.id}
                        isEditor={true}
                    />
                ))}
            </div>
          </div>
        </main>
      </div>

      {/* Editor Panel */}
      <aside className="w-96 bg-white border-l border-gray-200 flex-shrink-0 h-screen overflow-y-auto">
        <EditorPanel 
          selectedElement={selectedElement} 
          onUpdateElement={handleUpdateElement}
          onUpdateElementAsHtml={handleUpdateElementAsHtml}
          onDeselect={() => setSelectedElement(null)}
        />
      </aside>
    </div>
  );
};

export default LPEditor;