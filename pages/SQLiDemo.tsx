import React, { useState } from 'react';
import { Database, Unlock, Shield, AlertOctagon } from 'lucide-react';

export const SQLiDemo: React.FC = () => {
  const [username, setUsername] = useState("admin' OR '1'='1");
  const [activeTab, setActiveTab] = useState<'vulnerable' | 'secure'>('vulnerable');

  // Simulated DB
  const mockDB = [
    { id: 1, user: 'admin', pass: 'sUpErSeCrEt' },
    { id: 2, user: 'guest', pass: 'guest123' }
  ];

  // Logic to simulate vulnerable query
  const getVulnerableQuery = () => {
    return `SELECT * FROM users WHERE username = '${username}'`;
  };

  // Logic to check if vulnerable query succeeds
  const checkVulnerable = () => {
    // A simplified check: if the string contains OR '1'='1, it basically dumps the DB in this simulation
    if (username.includes("' OR '1'='1")) {
      return { success: true, data: mockDB, reason: "Injected 'OR' condition matches all rows." };
    }
    const found = mockDB.find(u => u.user === username);
    return found ? { success: true, data: [found], reason: "Exact match found." } : { success: false, data: [], reason: "No user found." };
  };

  const vulnerableResult = checkVulnerable();

  return (
    <div className="space-y-6">
      <div className="bg-cyber-800 p-6 rounded-xl border border-cyber-700">
        <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
          <Database className="text-blue-400" />
          SQL Injection (SQLi)
        </h2>
        <p className="text-gray-300 mb-6">
          SQL Injection happens when untrusted user input is directly concatenated into a database query string.
          This allows attackers to manipulate the query logic.
        </p>

        {/* Tabs */}
        <div className="flex space-x-2 border-b border-cyber-700 mb-6">
          <button
            onClick={() => setActiveTab('vulnerable')}
            className={`pb-2 px-4 text-sm font-medium transition-colors ${activeTab === 'vulnerable' ? 'text-red-400 border-b-2 border-red-400' : 'text-gray-400 hover:text-white'}`}
          >
            Vulnerable Code
          </button>
          <button
            onClick={() => setActiveTab('secure')}
            className={`pb-2 px-4 text-sm font-medium transition-colors ${activeTab === 'secure' ? 'text-green-400 border-b-2 border-green-400' : 'text-gray-400 hover:text-white'}`}
          >
            Secure Code (Parameterized)
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Interactive Input */}
          <div className="space-y-4">
             <div className="bg-cyber-900 p-4 rounded-lg border border-gray-700">
                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Login Input (Username)</label>
                <input 
                  type="text" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-black text-white p-2 border border-gray-600 rounded font-mono text-sm focus:border-blue-500 outline-none"
                />
                <div className="mt-2 text-xs text-gray-400">
                  Try typing: <span className="text-yellow-500 bg-gray-800 px-1">admin' OR '1'='1</span>
                </div>
             </div>

             <div className="p-4 rounded-lg bg-[#0d1117] font-mono text-sm border border-gray-700 overflow-x-auto">
                <div className="text-gray-500 mb-2">// Query Construction</div>
                {activeTab === 'vulnerable' ? (
                  <>
                    <span className="text-purple-400">const</span> query = <span className="text-green-400">"SELECT * FROM users WHERE username = '"</span> + input + <span className="text-green-400">"'"</span>;
                  </>
                ) : (
                  <>
                    <span className="text-gray-500">// Using '?' as placeholder</span><br/>
                    <span className="text-purple-400">const</span> query = <span className="text-green-400">"SELECT * FROM users WHERE username = ?"</span>;<br/>
                    <span className="text-blue-400">db</span>.run(query, [input]);
                  </>
                )}
             </div>
          </div>

          {/* Result Visualization */}
          <div className="space-y-4">
            <div className="bg-cyber-900 p-4 rounded-lg border border-gray-700 h-full">
              <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Database Interpreter View</label>
              
              {activeTab === 'vulnerable' ? (
                <div className="mb-4">
                    <p className="text-xs text-gray-400 mb-1">Final Executed Query:</p>
                    <div className="p-2 bg-red-900/20 border border-red-500/30 text-red-200 font-mono text-sm rounded break-all">
                        {getVulnerableQuery()}
                    </div>
                </div>
              ) : (
                 <div className="mb-4">
                    <p className="text-xs text-gray-400 mb-1">Prepared Statement:</p>
                    <div className="p-2 bg-green-900/20 border border-green-500/30 text-green-200 font-mono text-sm rounded">
                        SELECT * FROM users WHERE username = ?
                    </div>
                    <p className="text-xs text-gray-500 mt-1">Input is treated strictly as data, not code.</p>
                </div>
              )}

              <div className="border-t border-gray-700 pt-4">
                 <p className="text-xs font-bold text-gray-400 mb-2">Query Result:</p>
                 {activeTab === 'vulnerable' && vulnerableResult.success ? (
                    <div className="bg-red-500/10 p-2 rounded">
                        <div className="flex items-center gap-2 text-red-400 text-sm font-bold mb-2">
                             <Unlock size={16} /> DATA LEAKED!
                        </div>
                        <pre className="text-xs text-gray-300 overflow-auto">
                            {JSON.stringify(vulnerableResult.data, null, 2)}
                        </pre>
                    </div>
                 ) : activeTab === 'secure' && username.includes("OR '1'='1") ? (
                    <div className="bg-green-500/10 p-2 rounded">
                         <div className="flex items-center gap-2 text-green-400 text-sm font-bold mb-2">
                             <Shield size={16} /> BLOCKED
                        </div>
                        <p className="text-xs text-gray-300">
                          Database searched for a user literally named "admin' OR '1'='1". None found.
                        </p>
                    </div>
                 ) : (
                    <div className="text-gray-500 text-sm italic">
                        {activeTab === 'vulnerable' ? vulnerableResult.reason : "No matching user found."}
                    </div>
                 )}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="bg-blue-900/20 border border-blue-900/50 p-4 rounded-lg flex gap-3 items-start">
        <AlertOctagon className="text-blue-500 shrink-0 mt-1" />
        <div>
            <h3 className="font-bold text-blue-400">The Fix: Parameterized Queries</h3>
            <p className="text-sm text-gray-300 mt-1">
                Instead of combining strings, use the database driver's placeholder feature (like <code>?</code> in SQLite). 
                The database engine compiles the SQL statement first, then inserts the user input securely, neutralizing any SQL commands inside the input.
            </p>
        </div>
      </div>
    </div>
  );
};