import React, { useState, useEffect } from 'react';
import { parseAndGenerateWiki } from './services/gemini';
import ArticleContent from './components/ArticleContent';
import { WikiProfileData } from './types';

// Default input provided by the prompt, converted to English keys
const DEFAULT_WIKITEXT = `{{Incomplete|Neutral point of view criticism section}}
{{Infobox person
| name               = Oktay Macutay 
| image              =  [[File:Coat of arms of the Ottoman Empire (1882–1922).svg|100px]]
| birth_name         = 
| other_names        = Zaza
| birth_date         = {{Birth date|2007|1|1}}
| birth_place        =  [[Siverek]], [[Şanlıurfa]], [[Turkey]]
| parents            = Vatan
| nationality        = [[Zazas|Zaza]]
| ethnicity          = [[Mesopotamia]]
| citizenship        = [[Turkey]] 
| occupation         = [[Hacker]]
| years_active       = 2019–2022
| influenced_by      = [[Ahmet Kaya]] </br> [[Yılmaz Güney]] </Br> [[Che Guevara]]
}}`;

const App: React.FC = () => {
  const [input, setInput] = useState(DEFAULT_WIKITEXT);
  const [data, setData] = useState<WikiProfileData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!process.env.API_KEY) {
      setError("API Key missing. Please check your environment configuration.");
      return;
    }
    
    setLoading(true);
    setError(null);
    try {
      const result = await parseAndGenerateWiki(input);
      setData(result);
    } catch (err) {
      setError("Failed to generate profile. Ensure valid WikiText or check API limits.");
    } finally {
      setLoading(false);
    }
  };

  // Auto-generate on first load for better UX
  useEffect(() => {
    handleGenerate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gray-200">
      
      {/* Sidebar / Editor Area */}
      <div className="w-full md:w-1/3 bg-[#2c2e33] text-gray-300 p-4 flex flex-col border-r border-gray-600 shadow-xl z-10">
        <h2 className="text-xl font-bold mb-4 text-white flex items-center gap-2">
           <span className="text-2xl">W</span> WikiCode Editor
        </h2>
        
        <p className="text-xs mb-2 text-gray-400">
          Paste Wiki-markup below to generate a preview using Gemini AI.
        </p>

        <textarea
          className="flex-1 w-full bg-[#1e1e1e] text-green-400 font-mono text-xs p-3 rounded border border-gray-600 focus:border-blue-500 focus:outline-none resize-none mb-4"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Paste {{Infobox}} here..."
        />
        
        <button
          onClick={handleGenerate}
          disabled={loading}
          className={`w-full py-3 rounded font-bold text-white transition-all
            ${loading 
              ? 'bg-gray-600 cursor-not-allowed opacity-70' 
              : 'bg-blue-600 hover:bg-blue-500 shadow-lg'
            }`}
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generating...
            </span>
          ) : (
            "Update Preview"
          )}
        </button>

        {error && (
          <div className="mt-3 p-3 bg-red-900/50 border border-red-500 text-red-200 text-xs rounded">
            {error}
          </div>
        )}
      </div>

      {/* Main Content / Preview Area */}
      <div className="w-full md:w-2/3 overflow-y-auto bg-gray-100 relative">
        {/* Navbar Simulation */}
        <div className="bg-white border-b border-[#a2a9b1] h-12 flex items-center px-6 sticky top-0 z-20 shadow-sm">
          <div className="flex items-center gap-4 w-full max-w-[960px] mx-auto">
             <div className="font-serif-wiki font-bold text-lg tracking-tight">Wikipedia</div>
             <div className="flex-1 relative mx-4">
               <input 
                 disabled 
                 className="w-full bg-[#f8f9fa] border border-[#a2a9b1] rounded py-1 px-3 text-sm placeholder-gray-500"
                 placeholder="Search Wikipedia"
                />
             </div>
             <div className="text-sm text-[#0645ad] font-semibold hidden sm:block">Create account</div>
             <div className="text-sm text-[#0645ad] font-semibold hidden sm:block">Log in</div>
          </div>
        </div>

        {/* Page Content */}
        <div className="max-w-[960px] mx-auto my-6 bg-white shadow-xl min-h-[calc(100vh-6rem)]">
          {data ? (
            <ArticleContent data={data} />
          ) : (
            <div className="flex flex-col items-center justify-center h-96 text-gray-500">
               {!loading && (
                 <>
                  <div className="text-6xl mb-4 text-gray-300 font-serif-wiki">W</div>
                  <p>Use the button on the left to generate a profile.</p>
                 </>
               )}
            </div>
          )}
        </div>
        
        {/* Footer Simulation */}
        <div className="max-w-[960px] mx-auto py-6 px-4 text-xs text-gray-500 border-t border-gray-300 mt-8">
           <p className="mb-2">This page was last edited on {new Date().toLocaleDateString('en-US')}.</p>
           <p>Text is available under the Creative Commons Attribution-ShareAlike License; additional terms may apply. By using this site, you agree to the Terms of Use and Privacy Policy.</p>
        </div>
      </div>
    </div>
  );
};

export default App;