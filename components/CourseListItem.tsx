import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Course } from '../types';

interface CourseListItemProps {
  course: Course;
  isSelected: boolean;
  onClick: () => void;
}

export const CourseListItem: React.FC<CourseListItemProps> = ({ course, isSelected, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className={`w-full p-3 mb-2 rounded-xl border cursor-pointer transition-all duration-200 flex items-center justify-between group
        ${isSelected 
          ? 'bg-gov-blue text-white border-gov-blue shadow-md' 
          : 'bg-white border-transparent hover:bg-gray-50 text-gray-700'
        }`}
    >
      <div className="flex items-center space-x-3 overflow-hidden">
        {/* Ícone com inicial */}
        <div className={`
          w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 font-bold text-base shadow-sm
          ${isSelected ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-500'}
        `}>
          {course.title.charAt(0)}
        </div>
        
        {/* Apenas o Título */}
        <div className="flex flex-col justify-center overflow-hidden">
          <h4 className={`font-semibold text-sm truncate leading-tight ${isSelected ? 'text-white' : 'text-gray-800'}`}>
            {course.title}
          </h4>
        </div>
      </div>

      <ChevronRight className={`w-4 h-4 flex-shrink-0 transition-transform opacity-70 ${isSelected ? 'text-white translate-x-1' : 'text-gray-300'}`} />
    </div>
  );
};