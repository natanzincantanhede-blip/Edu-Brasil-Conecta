import React, { useState } from 'react';
import { Sparkles, Search, Loader2, BookOpen, AlertCircle } from 'lucide-react';
import { getAiCourseRecommendations } from '../services/geminiService';
import { AiRecommendation } from '../types';

export const AiAssistant: React.FC = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<AiRecommendation[] | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setRecommendations(null);
    
    // Simulate a bit of "thinking" time for better UX if API is too fast, 
    // though Gemini is usually quick.
    const results = await getAiCourseRecommendations(query);
    setRecommendations(results);
    setLoading(false);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center p-3 bg-gov-accent/20 rounded-full mb-4">
          <Sparkles className="w-8 h-8 text-gov-dark" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">O que você quer aprender hoje?</h2>
        <p className="text-gray-600">
          Nossa Inteligência Artificial busca os melhores cursos gratuitos baseados no seu interesse.
        </p>
      </div>

      <form onSubmit={handleSearch} className="mb-12 relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ex: Culinária para iniciantes, Física Quântica, Conserto de Celular..."
          className="w-full px-6 py-4 rounded-2xl border-2 border-gray-200 focus:border-gov-light focus:ring-4 focus:ring-gov-light/20 outline-none text-lg shadow-sm transition-all pl-12"
        />
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-6 h-6" />
        <button
          type="submit"
          disabled={loading || !query.trim()}
          className="absolute right-2 top-2 bottom-2 bg-gov-blue hover:bg-gov-dark text-white px-6 rounded-xl font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Buscar'}
        </button>
      </form>

      {loading && (
        <div className="flex flex-col items-center justify-center py-12 text-gray-500">
          <Loader2 className="w-10 h-10 animate-spin text-gov-light mb-4" />
          <p>Consultando base de dados educacional...</p>
        </div>
      )}

      {recommendations && (
        <div className="space-y-6 animate-fade-in">
          <h3 className="text-xl font-semibold text-gray-800 flex items-center">
            <BookOpen className="w-5 h-5 mr-2 text-gov-light" />
            Recomendações Encontradas
          </h3>
          
          {recommendations.length === 0 ? (
             <div className="bg-yellow-50 border border-yellow-100 rounded-xl p-6 text-center text-yellow-800 flex flex-col items-center">
                <AlertCircle className="w-8 h-8 mb-2 opacity-50"/>
                <p>Não encontramos cursos específicos para esse termo no momento.</p>
                <p className="text-sm mt-1">Tente termos mais abrangentes como "Informática" ou "Gestão".</p>
             </div>
          ) : (
            <div className="grid gap-4">
              {recommendations.map((rec, idx) => (
                <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:border-gov-light/30 transition-all">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-bold uppercase text-gov-blue bg-blue-50 px-2 py-1 rounded">
                      {rec.platform}
                    </span>
                    <span className="text-xs text-gray-500 flex items-center">
                      <Clock className="w-3 h-3 mr-1" /> {rec.estimatedDuration}
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">{rec.title}</h4>
                  <p className="text-gray-600 text-sm mb-4">{rec.description}</p>
                  
                  <div className="text-xs text-gray-400 italic">
                    * Busque este curso no site oficial da {rec.platform}
                  </div>
                </div>
              ))}
            </div>
          )}
          
          <div className="mt-8 p-4 bg-gray-50 rounded-lg text-xs text-gray-500 text-center">
            Nota: Esta busca utiliza Inteligência Artificial para sugerir cursos existentes. A disponibilidade pode variar.
          </div>
        </div>
      )}
    </div>
  );
};

// Simple icon for use inside the component
function Clock({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}