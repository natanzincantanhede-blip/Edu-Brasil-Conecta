import React from 'react';
import { Course } from '../types';
import { ExternalLink, CheckCircle, Trophy, Clock, Target, ArrowRight } from 'lucide-react';

interface ProviderDetailProps {
  course: Course | null;
}

export const ProviderDetail: React.FC<ProviderDetailProps> = ({ course }) => {
  if (!course) {
    return (
      <div className="h-full min-h-[500px] flex flex-col items-center justify-center bg-white rounded-3xl border border-dashed border-gray-300 p-8 text-center animate-fade-in">
        <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6">
          <Target className="w-10 h-10 text-gray-300" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">Selecione um Portal</h3>
        <p className="text-gray-500 max-w-sm">
          Clique em uma das opções da lista à esquerda para ver os detalhes completos, benefícios e o link de acesso.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden sticky top-24 animate-fade-in h-fit">
      {/* Header com Imagem */}
      <div className="relative h-48 sm:h-64">
        <div className="absolute inset-0 bg-gradient-to-t from-gov-dark via-transparent to-transparent z-10 opacity-90" />
        <img 
          src={course.imageUrl} 
          alt={course.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
          <div className="flex items-center space-x-2 mb-2">
            <span className="bg-gov-accent text-gov-dark px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              {course.category}
            </span>
            <span className="bg-white/20 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-medium flex items-center">
              <Clock className="w-3 h-3 mr-1" />
              {course.duration || 'Livre'}
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-1 shadow-sm leading-tight">
            {course.title}
          </h2>
          <p className="text-blue-100 font-medium text-lg flex items-center">
            Oferecido por {course.provider}
          </p>
        </div>
      </div>

      <div className="p-8">
        {/* Call to Action - Link Principal */}
        <div className="mb-10">
          <a 
            href={course.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center bg-gov-blue hover:bg-gov-dark text-white text-lg font-bold py-4 px-6 rounded-xl shadow-lg shadow-blue-500/20 transform hover:-translate-y-1 transition-all duration-300 group"
          >
            Acessar Site Oficial
            <ExternalLink className="ml-2 w-5 h-5 group-hover:rotate-12 transition-transform" />
          </a>
          <p className="text-center text-xs text-gray-400 mt-3">
            Você será redirecionado para o ambiente seguro da {course.provider}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Coluna 1: Descrição e Pontos Fortes */}
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">Sobre a Plataforma</h3>
              <p className="text-gray-700 leading-relaxed text-lg">
                {course.description}
              </p>
            </div>

            <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
              <div className="flex items-start space-x-3">
                <div className="bg-gov-blue p-2 rounded-lg shrink-0">
                  <Trophy className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-gov-dark mb-1">Ponto Forte</h4>
                  <p className="text-sm text-blue-900 leading-relaxed">
                    {course.strengths}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Coluna 2: Lista de Benefícios */}
          <div>
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Principais Benefícios</h3>
            <ul className="space-y-3">
              {course.benefits && course.benefits.map((benefit, index) => (
                <li key={index} className="flex items-start bg-gray-50 p-3 rounded-lg hover:bg-gray-100 transition-colors">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 shrink-0 mt-0.5" />
                  <span className="text-gray-700 font-medium text-sm">{benefit}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 pt-6 border-t border-gray-100">
               <div className="flex items-center text-gray-500 text-sm">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                  Plataforma verificada e ativa
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};