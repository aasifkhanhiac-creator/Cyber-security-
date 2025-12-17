import React, { useState } from 'react';
import { Code, Skull, ShieldCheck, Play } from 'lucide-react';

export const XSSDemo: React.FC = () => {
  const [comment, setComment] = useState("<img src=x onerror=alert('Hacked!')>");
  const [posts, setPosts] = useState<string[]>([]);

  const handlePost = () => {
    if (comment.trim()) {
      setPosts([...posts, comment]);
      setComment('');
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-cyber-800 p-6 rounded-xl border border-cyber-700">
        <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
          <Code className="text-purple-400" />
          Cross-Site Scripting (XSS)
        </h2>
        <p className="text-gray-300 mb-6">
          XSS allows attackers to inject malicious scripts into web pages viewed by other users. 
          This is often used to steal session cookies.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Attacker View */}
            <div className="space-y-4">
                <div className="bg-cyber-900 p-4 rounded-lg border border-gray-700">
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Post a Comment</label>
                    <textarea 
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        className="w-full bg-black text-white p-2 border border-gray-600 rounded font-mono text-sm focus:border-purple-500 outline-none h-24"
                        placeholder="Enter comment..."
                    />
                    <div className="mt-2 flex justify-between items-center">
                        <span className="text-xs text-gray-500">Try: <code className="text-pink-400">{"<script>..."}</code> or <code className="text-pink-400">{"<img onerror=...>"}</code></span>
                        <button 
                            onClick={handlePost}
                            className="bg-purple-600 hover:bg-purple-500 text-white px-4 py-1 rounded text-sm font-bold flex items-center gap-1"
                        >
                            <Play size={14} /> Post
                        </button>
                    </div>
                </div>
            </div>

            {/* Victim View */}
            <div className="space-y-6">
                {/* Vulnerable Render */}
                <div className="bg-red-900/10 border border-red-900/30 p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2 text-red-400 border-b border-red-900/30 pb-2">
                        <Skull size={18} />
                        <h3 className="font-bold text-sm">Vulnerable Output (Unescaped)</h3>
                    </div>
                    <div className="space-y-2 max-h-40 overflow-y-auto">
                        {posts.length === 0 && <p className="text-gray-600 text-xs italic">No comments yet.</p>}
                        {posts.map((p, i) => (
                            <div key={i} className="bg-black/40 p-2 rounded">
                                <p className="text-xs text-gray-500 mb-1">User123 says:</p>
                                {/* DANGEROUSLY SET INNER HTML - SIMULATING VULNERABILITY */}
                                <div 
                                    className="text-sm text-gray-300 break-words"
                                    dangerouslySetInnerHTML={{ __html: p }}
                                />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Secure Render */}
                <div className="bg-green-900/10 border border-green-900/30 p-4 rounded-lg">
                     <div className="flex items-center gap-2 mb-2 text-green-400 border-b border-green-900/30 pb-2">
                        <ShieldCheck size={18} />
                        <h3 className="font-bold text-sm">Secure Output (React/Escaped)</h3>
                    </div>
                    <div className="space-y-2 max-h-40 overflow-y-auto">
                        {posts.length === 0 && <p className="text-gray-600 text-xs italic">No comments yet.</p>}
                        {posts.map((p, i) => (
                            <div key={i} className="bg-black/40 p-2 rounded">
                                <p className="text-xs text-gray-500 mb-1">User123 says:</p>
                                {/* SECURE BY DEFAULT IN REACT */}
                                <div className="text-sm text-gray-300 break-words">
                                    {p}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};