import React, { useState } from 'react';
import { CloseIcon, SparklesIcon } from './icons';
import { GoogleGenAI } from '@google/genai';

interface AIGenerateModalProps {
  onClose: () => void;
  onGenerate: (text: string) => void;
  initialText?: string;
}

// Ensure API_KEY is available from environment variables
const API_KEY = process.env.API_KEY;

const AIGenerateModal: React.FC<AIGenerateModalProps> = ({ onClose, onGenerate, initialText }) => {
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError('プロンプトを入力してください。');
      return;
    }
    if (!API_KEY) {
      setError("APIキーが設定されていません。");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const ai = new GoogleGenAI({ apiKey: API_KEY });
      
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `現在のテキスト: 「${initialText}」\n指示: ${prompt}`,
        config: {
          systemInstruction: "あなたはプロのコピーライターです。与えられた指示に従ってテキストを修正し、結果のテキストのみを返してください。挨拶、説明、前置き、箇条書きの記号、Markdownの書式設定は一切含めないでください。",
        },
      });

      let rawText = response.text.trim();
      
      // Post-processing to remove any remaining artifacts.
      // Split by new lines and find the first meaningful line.
      const lines = rawText.split('\n').filter(line => line.trim() !== '');
      let generatedText = lines[0] || ''; // Fallback to the first line

      // More robust filtering to find the actual copy
      for (const line of lines) {
        // Skip common conversational filler/preambles in Japanese
        if (/^(承知|はい|もちろんです|以下|こちら)/.test(line)) {
            continue;
        }
        // Take the first line that doesn't seem like a preamble
        generatedText = line;
        break;
      }
      
      // Remove list markers and markdown bolding
      generatedText = generatedText.replace(/^\s*[\*-\d]+\.\s*/, '').replace(/\*\*/g, '').trim();

      onGenerate(generatedText);
      onClose();
    } catch (e) {
      console.error(e);
      setError('AIの生成に失敗しました。もう一度お試しください。');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-gray-800 bg-opacity-75 flex items-center justify-center z-50"
      aria-modal="true"
      role="dialog"
    >
      <div className="bg-white rounded-lg shadow-xl w-full max-w-lg transform transition-all">
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <h3 className="font-semibold text-lg text-gray-800 flex items-center gap-2">
            <SparklesIcon className="w-5 h-5 text-indigo-500" />
            AIでテキストを生成
          </h3>
          <button onClick={onClose} className="p-1 rounded-md hover:bg-gray-100">
            <CloseIcon className="w-5 h-5 text-gray-600" />
            <span className="sr-only">閉じる</span>
          </button>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label htmlFor="ai-prompt" className="block text-sm font-medium text-gray-700 mb-1">
              AIへの指示
            </label>
            <textarea
              id="ai-prompt"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={4}
              placeholder="例：もっと短く、インパクトのある表現に"
              className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
              disabled={isLoading}
            />
            <p className="mt-1 text-xs text-gray-500">現在のテキスト「{initialText}」を基に、どのような変更を加えたいか具体的に指示してください。</p>
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
        </div>
        <div className="px-6 py-3 bg-gray-50 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
            disabled={isLoading}
          >
            キャンセル
          </button>
          <button
            onClick={handleGenerate}
            className="px-4 py-2 bg-indigo-600 border border-transparent rounded-md text-sm font-medium text-white hover:bg-indigo-700 flex items-center justify-center gap-2 disabled:bg-indigo-300"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>生成中...</span>
              </>
            ) : (
                '生成する'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIGenerateModal;