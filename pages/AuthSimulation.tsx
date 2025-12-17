import React, { useState, useEffect } from 'react';
import { Lock, ArrowRight, ShieldCheck, AlertTriangle } from 'lucide-react';

export const AuthSimulation: React.FC = () => {
  const [password, setPassword] = useState('MySecretPass123');
  const [salt, setSalt] = useState('');
  const [hash, setHash] = useState('');
  const [isAnimating, setIsAnimating] = useState(false);

  // Simulate bcrypt behavior
  const generateHash = () => {
    setIsAnimating(true);
    setHash('Hashing...');
    
    // Artificial delay to simulate "work factor"
    setTimeout(() => {
      const newSalt = '$2b$10$' + Math.random().toString(36).substring(2, 24);
      setSalt(newSalt);
      // Fake hash for visual purposes
      const fakeHash = newSalt + btoa(password).substring(0, 31);
      setHash(fakeHash);
      setIsAnimating(false);
    }, 800);
  };

  useEffect(() => {
    generateHash();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="space-y-6">
      <div className="bg-cyber-800 p-6 rounded-xl border border-cyber-700">
        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
          <ShieldCheck className="text-cyber-accent" />
          Secure Authentication & Hashing
        </h2>
        <p className="text-gray-300 mb-6">
          Never store passwords in plain text! When a user registers, we use a hashing algorithm (like 
          <code className="bg-gray-800 px-1 py-0.5 rounded text-yellow-500 mx-1">bcrypt</code>) 
          to transform the password into a secure string. Even if the database is stolen, the attacker cannot read the password.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Input Section */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">User Input (Plain Text)</label>
              <input
                type="text"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-cyber-900 border border-cyber-700 text-white p-3 rounded-lg focus:ring-2 focus:ring-cyber-500 outline-none"
              />
            </div>
            <button
              onClick={generateHash}
              className="w-full bg-cyber-500 hover:bg-cyber-400 text-white font-bold py-2 px-4 rounded-lg transition-all active:scale-95"
            >
              Simulate Hashing Process
            </button>
          </div>

          {/* Visualizer Section */}
          <div className="relative bg-cyber-900 p-6 rounded-xl border border-dashed border-gray-600">
             <div className="absolute -left-3 top-1/2 -translate-y-1/2 bg-cyber-800 p-1 rounded-full border border-gray-600 hidden md:block">
                <ArrowRight className="text-gray-400" />
             </div>

             <div className="space-y-4 font-mono text-xs md:text-sm">
                <div className="flex justify-between text-gray-400 border-b border-gray-800 pb-2">
                   <span>Algorithm:</span>
                   <span className="text-cyber-400">BCRYPT (Cost: 10)</span>
                </div>
                <div className="flex justify-between text-gray-400 border-b border-gray-800 pb-2">
                   <span>Salt (Random):</span>
                   <span className="text-yellow-500">{isAnimating ? 'Generating...' : salt.substring(0, 15) + '...'}</span>
                </div>
                <div>
                   <span className="block text-gray-400 mb-1">Resulting Hash (Stored in DB):</span>
                   <div className={`break-all p-2 rounded ${isAnimating ? 'bg-yellow-900/20 text-yellow-500' : 'bg-green-900/20 text-green-400'} transition-colors duration-300`}>
                     {hash}
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>

      <div className="bg-red-900/20 border border-red-900/50 p-4 rounded-lg flex gap-3 items-start">
        <AlertTriangle className="text-red-500 shrink-0 mt-1" />
        <div>
            <h3 className="font-bold text-red-400">Why not just MD5 or SHA256?</h3>
            <p className="text-sm text-gray-300 mt-1">
                Simple hashing (like MD5) is too fast. Hackers can check billions of passwords per second. 
                <strong>Bcrypt</strong> is designed to be slow, making it computationally expensive for attackers to guess passwords using brute-force.
            </p>
        </div>
      </div>
    </div>
  );
};