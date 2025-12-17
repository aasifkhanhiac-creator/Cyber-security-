import React from 'react';
import { FileDown, Terminal, Database, BookOpen } from 'lucide-react';
import { CodeBlock } from '../components/CodeBlock';
import { BACKEND_SERVER_JS, PACKAGE_JSON, README_MD } from '../constants';

export const ProjectFiles: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="bg-cyber-800 p-6 rounded-xl border border-cyber-700">
        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
          <FileDown className="text-cyber-accent" />
          Project Source Files
        </h2>
        <p className="text-gray-300 mb-6">
          Below are the core files you need for your BCA project. Copy these files to create a functional Node.js application on your local machine.
        </p>

        <div className="space-y-8">
            {/* Step 1 */}
            <div>
                <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                    <Terminal size={20} className="text-blue-400" />
                    1. package.json
                </h3>
                <p className="text-sm text-gray-400 mb-2">Defines the project and dependencies (Express, SQLite, Bcrypt).</p>
                <CodeBlock 
                    title="package.json" 
                    language="json" 
                    code={PACKAGE_JSON} 
                />
            </div>

            {/* Step 2 */}
            <div>
                <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                    <Database size={20} className="text-yellow-400" />
                    2. server.js (The Backend)
                </h3>
                <p className="text-sm text-gray-400 mb-2">Contains the secure login logic, database connection, and API routes.</p>
                <CodeBlock 
                    title="server.js" 
                    language="javascript" 
                    code={BACKEND_SERVER_JS} 
                />
            </div>

             {/* Step 3 */}
             <div>
                <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                    <BookOpen size={20} className="text-purple-400" />
                    3. README.md
                </h3>
                <p className="text-sm text-gray-400 mb-2">Documentation explaining how to install and run the project.</p>
                <CodeBlock 
                    title="README.md" 
                    language="markdown" 
                    code={README_MD} 
                />
            </div>
        </div>
      </div>
    </div>
  );
};