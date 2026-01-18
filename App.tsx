
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import FileUpload from './components/FileUpload';
import ArrangementForm from './components/ArrangementForm';
import { AccessArrangementData, FileData, ExtraTimeReason } from './types';
import { analyzeDocuments } from './services/geminiService';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<AccessArrangementData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFilesSelected = async (files: FileData[]) => {
    if (files.length === 0) return;
    
    setIsLoading(true);
    setError(null);
    try {
      const result = await analyzeDocuments(files);
      setFormData(result);
    } catch (err: any) {
      console.error(err);
      setError("Failed to analyze documents. Please ensure the documents contain clear text and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setFormData(null);
    setError(null);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen flex flex-col pb-20">
      <Header />
      
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 pt-12">
        {!formData ? (
          <div className="max-w-2xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <h1 className="text-4xl font-extrabold text-slate-900 sm:text-5xl">
                Exam Access Arrangements <span className="text-indigo-600">Simplified</span>
              </h1>
              <p className="text-xl text-slate-600 max-w-prose mx-auto">
                Generate professional arrangement reports in seconds by analyzing specialist reports, scores, and teacher evidence.
              </p>
            </div>

            <FileUpload onFilesSelected={handleFilesSelected} isLoading={isLoading} />

            {error && (
              <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg flex items-center gap-3 animate-bounce">
                <i className="fas fa-exclamation-circle"></i>
                <p className="text-sm font-medium">{error}</p>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
              <div className="p-6 bg-white rounded-xl border border-slate-100 shadow-sm">
                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-4">
                  <i className="fas fa-bolt"></i>
                </div>
                <h3 className="font-bold text-slate-800 mb-2">Fast Analysis</h3>
                <p className="text-sm text-slate-500 leading-relaxed">Instantly extracts scores, student data, and required support from multi-page PDFs.</p>
              </div>
              <div className="p-6 bg-white rounded-xl border border-slate-100 shadow-sm">
                <div className="w-10 h-10 bg-green-50 text-green-600 rounded-full flex items-center justify-center mb-4">
                  <i className="fas fa-shield-alt"></i>
                </div>
                <h3 className="font-bold text-slate-800 mb-2">GDPR Compliant</h3>
                <p className="text-sm text-slate-500 leading-relaxed">Processing is handled through professional secure channels for sensitive educational data.</p>
              </div>
              <div className="p-6 bg-white rounded-xl border border-slate-100 shadow-sm">
                <div className="w-10 h-10 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center mb-4">
                  <i className="fas fa-check-double"></i>
                </div>
                <h3 className="font-bold text-slate-800 mb-2">Smart Validation</h3>
                <p className="text-sm text-slate-500 leading-relaxed">Automatically detects thresholds for 25% extra time and other standard arrangements.</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900">Generated Arrangement Form</h2>
                <p className="text-slate-500">Review and verify the AI-extracted recommendations below.</p>
              </div>
              <div className="flex gap-3">
                <button 
                  onClick={handleReset}
                  className="px-4 py-2 text-slate-600 font-bold hover:bg-slate-100 rounded-lg transition-colors"
                >
                  Start Over
                </button>
                <button 
                  onClick={handlePrint}
                  className="px-6 py-2 bg-indigo-600 text-white font-bold rounded-lg shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center gap-2"
                >
                  <i className="fas fa-print"></i>
                  Print Form
                </button>
              </div>
            </div>

            <ArrangementForm data={formData} onChange={setFormData} />
          </div>
        )}
      </main>

      <footer className="mt-auto py-8 text-center text-slate-400 text-sm print:hidden">
        <p>© 2024 AccessArranger AI. For professional educational use only. Always verify AI results.</p>
      </footer>

      <style>{`
        @media print {
          body { background: white; }
          .print\\:hidden { display: none !important; }
          header, footer, button, .bg-indigo-600 { display: none !important; }
          .shadow-sm, .shadow-lg { box-shadow: none !important; }
          .border { border: 1px solid #e2e8f0 !important; }
          main { padding-top: 0 !important; margin: 0 !important; max-width: 100% !important; }
          input, textarea { border: none !important; background: transparent !important; resize: none !important; }
          .bg-slate-900 { background: black !important; color: white !important; }
          .rounded-2xl, .rounded-xl { border-radius: 0 !important; }
          .bg-indigo-50 { background: transparent !important; }
          .border-indigo-600 { border-color: black !important; }
        }
      `}</style>
    </div>
  );
};

export default App;
