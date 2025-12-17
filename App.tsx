import React, { useState } from 'react';
import { Shield, Lock, Database, Code, FileText, Home, Terminal } from 'lucide-react';
import { NavItem, Page } from './types';
import { AuthSimulation } from './pages/AuthSimulation';
import { SQLiDemo } from './pages/SQLiDemo';
import { XSSDemo } from './pages/XSSDemo';
import { ProjectFiles } from './pages/ProjectFiles';

const NAV_ITEMS: NavItem[] = [
  { id: Page.HOME, label: 'Dashboard', icon: <Home size={18} /> },
  { id: Page.AUTH_SIM, label: 'Secure Auth', icon: <Lock size={18} /> },
  { id: Page.SQLI_DEMO, label: 'SQL Injection', icon: <Database size={18} /> },
  { id: Page.XSS_DEMO, label: 'XSS Prevention', icon: <Code size={18} /> },
  { id: Page.PROJECT_FILES, label: 'Get Source Code', icon: <FileText size={18} /> },
];

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<Page>(Page.HOME);

  const renderContent = () => {
    switch (activePage) {
      case Page.HOME:
        return (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-cyber-900 to-cyber-800 p-8 rounded-2xl border border-cyber-700 shadow-xl relative overflow-hidden">
               <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
               <h1 className="text-4xl font-bold text-white mb-4">Cyber Security Toolkit</h1>
               <p className="text-xl text-gray-300 max-w-2xl">
                 An interactive educational platform designed for BCA students to demonstrate web application security fundamentals.
               </p>
               <div className="mt-8 flex gap-4">
                 <button 
                   onClick={() => setActivePage(Page.AUTH_SIM)}
                   className="bg-cyber-500 hover:bg-cyber-400 text-white font-bold py-2 px-6 rounded-lg transition-colors flex items-center gap-2"
                 >
                   Start Learning <Shield size={18} />
                 </button>
                 <button 
                   onClick={() => setActivePage(Page.PROJECT_FILES)}
                   className="bg-gray-800 hover:bg-gray-700 text-white font-bold py-2 px-6 rounded-lg transition-colors border border-gray-600 flex items-center gap-2"
                 >
                   Download Code <Terminal size={18} />
                 </button>
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               <div className="bg-cyber-800 p-6 rounded-xl border border-cyber-700 hover:border-cyber-500 transition-colors cursor-pointer" onClick={() => setActivePage(Page.AUTH_SIM)}>
                  <div className="w-12 h-12 bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-400 mb-4">
                    <Lock size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Secure Auth</h3>
                  <p className="text-gray-400 text-sm">Learn how password hashing works and why plain text storage is dangerous.</p>
               </div>
               
               <div className="bg-cyber-800 p-6 rounded-xl border border-cyber-700 hover:border-cyber-500 transition-colors cursor-pointer" onClick={() => setActivePage(Page.SQLI_DEMO)}>
                  <div className="w-12 h-12 bg-red-900/30 rounded-lg flex items-center justify-center text-red-400 mb-4">
                    <Database size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">SQL Injection</h3>
                  <p className="text-gray-400 text-sm">See how attackers manipulate databases and how parameterized queries stop them.</p>
               </div>

               <div className="bg-cyber-800 p-6 rounded-xl border border-cyber-700 hover:border-cyber-500 transition-colors cursor-pointer" onClick={() => setActivePage(Page.XSS_DEMO)}>
                  <div className="w-12 h-12 bg-purple-900/30 rounded-lg flex items-center justify-center text-purple-400 mb-4">
                    <Code size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">XSS Attacks</h3>
                  <p className="text-gray-400 text-sm">Understand Cross-Site Scripting and how input sanitization protects users.</p>
               </div>
            </div>
          </div>
        );
      case Page.AUTH_SIM:
        return <AuthSimulation />;
      case Page.SQLI_DEMO:
        return <SQLiDemo />;
      case Page.XSS_DEMO:
        return <XSSDemo />;
      case Page.PROJECT_FILES:
        return <ProjectFiles />;
      default:
        return <div>Page not found</div>;
    }
  };

  return (
    <div className="min-h-screen bg-cyber-900 text-gray-100 font-sans selection:bg-cyber-500 selection:text-white">
      {/* Sidebar / Navbar */}
      <nav className="fixed bottom-0 w-full md:w-64 md:h-screen md:top-0 bg-cyber-800 border-t md:border-r border-cyber-700 z-50">
        <div className="hidden md:flex items-center gap-3 p-6 border-b border-cyber-700">
          <div className="w-8 h-8 bg-cyber-500 rounded flex items-center justify-center">
            <Shield className="text-white" size={20} />
          </div>
          <span className="font-bold text-lg tracking-wide text-white">CyberGuard</span>
        </div>

        <div className="flex md:flex-col justify-around md:justify-start p-2 md:p-4 gap-1 md:gap-2">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`flex flex-col md:flex-row items-center md:gap-3 p-2 md:px-4 md:py-3 rounded-lg transition-all
                ${activePage === item.id 
                  ? 'bg-cyber-700 text-white shadow-lg shadow-cyber-900/50' 
                  : 'text-gray-400 hover:text-white hover:bg-cyber-700/50'
                }`}
            >
              <span className={`${activePage === item.id ? 'text-cyber-400' : ''}`}>{item.icon}</span>
              <span className="text-xs md:text-sm font-medium mt-1 md:mt-0">{item.label}</span>
            </button>
          ))}
        </div>
        
        <div className="hidden md:block absolute bottom-6 left-0 w-full px-6">
          <div className="bg-cyber-900 p-3 rounded-lg border border-cyber-700 text-xs text-gray-500 text-center">
            BCA Project v1.0<br/>Secure & Educational
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pb-24 md:pb-8 md:pl-64 pt-8 px-4 md:px-8 max-w-7xl mx-auto">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;