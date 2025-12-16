import React, { useState, useMemo, useEffect } from 'react';
import { Header } from './components/Header';
import { ProviderDetail } from './components/ProviderDetail';
import { CourseListItem } from './components/CourseListItem';
import { AiAssistant } from './components/AiAssistant';
import { MOCK_COURSES } from './constants';
import { Course } from './types';
import { Search, Layers } from 'lucide-react';

function App() {
  const [currentView, setCurrentView] = useState<'directory' | 'ai-search'>('directory');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const filteredCourses = useMemo(() => {
    return MOCK_COURSES.filter((course) => {
      return course.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
             course.provider.toLowerCase().includes(searchTerm.toLowerCase());
    });
  }, [searchTerm]);

  // Seleciona automaticamente o primeiro curso ao filtrar ou carregar
  useEffect(() => {
    if (filteredCourses.length > 0 && !selectedCourse) {
      setSelectedCourse(filteredCourses[0]);
    } else if (filteredCourses.length > 0 && !filteredCourses.find(c => c.id === selectedCourse?.id)) {
        setSelectedCourse(filteredCourses[0]);
    }
  }, [filteredCourses, selectedCourse]);

  return (
    <div className="min-h-screen bg-[#F3F4F6] flex flex-col font-sans text-gray-900">
      <Header currentView={currentView} onViewChange={setCurrentView} />

      <main className="flex-grow container mx-auto px-4 py-6 md:py-8 max-w-7xl">
        {currentView === 'directory' ? (
          <div className="animate-fade-in flex flex-col h-full">
            
            {/* Main Content: Split View */}
            <div className="flex flex-col lg:flex-row gap-6 items-start relative h-[calc(100vh-140px)]">
              
              {/* Left Column: Clean List */}
              <div className="w-full lg:w-1/3 lg:min-w-[320px] flex flex-col h-full bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                
                {/* Header da Lista com Busca */}
                <div className="p-4 border-b border-gray-100 bg-white z-10">
                  <h3 className="font-bold text-gray-800 flex items-center mb-3 text-lg">
                    <Layers className="w-5 h-5 mr-2 text-gov-blue" />
                    Portais Disponíveis
                  </h3>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Search className="h-4 w-4 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      className="block w-full pl-9 pr-3 py-2 border border-gray-200 rounded-lg bg-gray-50 focus:bg-white text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gov-blue/50 transition-all"
                      placeholder="Buscar portal..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>

                {/* Lista Rápida Scrollável */}
                <div className="flex-grow overflow-y-auto p-2 scrollbar-thin scrollbar-thumb-gray-200">
                  {filteredCourses.length > 0 ? (
                    filteredCourses.map((course) => (
                      <CourseListItem 
                        key={course.id} 
                        course={course} 
                        isSelected={selectedCourse?.id === course.id}
                        onClick={() => {
                          setSelectedCourse(course);
                          if (window.innerWidth < 1024) {
                             document.getElementById('details-panel')?.scrollIntoView({ behavior: 'smooth' });
                          }
                        }}
                      />
                    ))
                  ) : (
                    <div className="text-center py-10">
                      <p className="text-gray-400 text-sm">Nenhum portal encontrado.</p>
                      <button onClick={() => setSearchTerm('')} className="text-gov-blue text-xs font-bold mt-2 hover:underline">Limpar busca</button>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column: Details Panel */}
              <div id="details-panel" className="w-full lg:w-2/3 h-full overflow-y-auto rounded-3xl no-scrollbar">
                 <ProviderDetail course={selectedCourse} />
              </div>

            </div>
          </div>
        ) : (
          <AiAssistant />
        )}
      </main>
    </div>
  );
}

export default App;