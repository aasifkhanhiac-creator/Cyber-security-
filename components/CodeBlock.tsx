import React, { useState } from 'react';
import { Clipboard, Check } from 'lucide-react';

interface CodeBlockProps {
  title: string;
  language: string;
  code: string;
  description?: string;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({ title, language, code, description }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-cyber-800 border border-cyber-700 rounded-lg overflow-hidden my-4 shadow-lg">
      <div className="flex justify-between items-center px-4 py-2 bg-cyber-900 border-b border-cyber-700">
        <div>
          <span className="text-cyber-400 font-bold text-sm">{title}</span>
          {description && <p className="text-gray-500 text-xs">{description}</p>}
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 text-xs text-gray-400 hover:text-white transition-colors"
        >
          {copied ? <Check size={14} className="text-green-500" /> : <Clipboard size={14} />}
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto text-sm font-mono text-gray-300 bg-[#0d1117]">
        <code>{code}</code>
      </pre>
    </div>
  );
};