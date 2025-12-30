
import React, { useState, useCallback } from 'react';
import { Tone, Recipient, Format, Length, GenerationParams, GeneratedMessage } from './types';
import { TONE_OPTIONS, RECIPIENT_OPTIONS, FORMAT_OPTIONS, LENGTH_OPTIONS } from './constants';
import { generateMessages } from './services/geminiService';
import { Button } from './components/ui/Button';
import { Select } from './components/ui/Select';
import { MessageCard } from './components/MessageCard';

export default function App() {
  const [params, setParams] = useState<GenerationParams>({
    context: '',
    tone: Tone.POLITE,
    recipient: Recipient.CLIENT,
    format: Format.EMAIL,
    length: Length.MEDIUM,
    includeVariations: true
  });

  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<GeneratedMessage[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!params.context.trim()) {
      setError("Please describe what you want to write about.");
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      const response = await generateMessages(params);
      setResults(response.messages);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleParamChange = (key: keyof GenerationParams, value: any) => {
    setParams(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Navigation Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-indigo-400">
                WordCraft AI
              </h1>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Master Communication</p>
            </div>
          </div>
          <div className="hidden sm:block">
            <span className="text-sm text-slate-500 font-medium italic">Your professional conversation strategist</span>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Input Form */}
        <section className="lg:col-span-5 flex flex-col gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-5">
            <div>
              <label className="text-sm font-bold text-slate-800 block mb-2">WHATS THE CONTEXT?</label>
              <textarea 
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-700 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all resize-none h-40"
                placeholder="Ex: I need to ask my boss for a Friday off to attend my cousin's wedding. I've finished all my urgent tasks."
                value={params.context}
                onChange={(e) => handleParamChange('context', e.target.value)}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Select 
                label="RECIPIENT" 
                options={RECIPIENT_OPTIONS}
                value={params.recipient}
                onChange={(e) => handleParamChange('recipient', e.target.value)}
              />
              <Select 
                label="TONE" 
                options={TONE_OPTIONS}
                value={params.tone}
                onChange={(e) => handleParamChange('tone', e.target.value)}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Select 
                label="FORMAT" 
                options={FORMAT_OPTIONS}
                value={params.format}
                onChange={(e) => handleParamChange('format', e.target.value)}
              />
              <Select 
                label="LENGTH" 
                options={LENGTH_OPTIONS}
                value={params.length}
                onChange={(e) => handleParamChange('length', e.target.value)}
              />
            </div>

            <label className="flex items-center gap-3 cursor-pointer group">
              <input 
                type="checkbox" 
                className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                checked={params.includeVariations}
                onChange={(e) => handleParamChange('includeVariations', e.target.checked)}
              />
              <span className="text-sm font-medium text-slate-600 group-hover:text-slate-800 transition-colors">Provide multiple variations</span>
            </label>

            <Button 
              className="w-full h-12 text-lg shadow-indigo-100 mt-2" 
              onClick={handleGenerate}
              isLoading={isLoading}
            >
              Generate Message
            </Button>

            {error && (
              <div className="p-3 bg-red-50 border border-red-100 text-red-600 text-sm rounded-lg flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                {error}
              </div>
            )}
          </div>

          <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100 flex items-start gap-4">
            <div className="text-indigo-600 bg-white p-2 rounded-lg shadow-sm">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <div>
              <h3 className="font-bold text-indigo-900 mb-1">Pro Tip</h3>
              <p className="text-indigo-700/80 text-sm leading-relaxed">
                Be specific about the "Why" in your context. The more details you give, the more personalized and natural the response will feel.
              </p>
            </div>
          </div>
        </section>

        {/* Right Column: Results Display */}
        <section className="lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
              YOUR GENERATED MESSAGES
            </h2>
            {results.length > 0 && (
              <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                {results.length} OPTIONS FOUND
              </span>
            )}
          </div>

          {isLoading ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-20 flex flex-col items-center justify-center text-center gap-4">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-8 h-8 bg-indigo-50 rounded-full"></div>
                </div>
              </div>
              <div className="animate-pulse">
                <p className="text-slate-500 font-medium">Crafting the perfect response...</p>
                <p className="text-xs text-slate-400 mt-1 italic">Thinking human-first</p>
              </div>
            </div>
          ) : results.length > 0 ? (
            <div className="flex flex-col gap-6">
              {results.map((msg, idx) => (
                <MessageCard key={idx} message={msg} />
              ))}
            </div>
          ) : (
            <div className="bg-slate-100/50 border-2 border-dashed border-slate-200 rounded-2xl p-20 flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-10 h-10 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
                </svg>
              </div>
              <h3 className="text-slate-600 font-bold text-lg">No messages generated yet</h3>
              <p className="text-slate-400 max-w-xs mt-2">
                Fill out the context and details on the left to start crafting professional communications.
              </p>
            </div>
          )}
        </section>
      </main>

      <footer className="bg-white border-t border-slate-200 py-6">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-400">
            © 2024 WordCraft AI. Powered by Gemini.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors text-sm font-medium">Privacy Policy</a>
            <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors text-sm font-medium">Terms of Service</a>
            <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors text-sm font-medium">Contact Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
