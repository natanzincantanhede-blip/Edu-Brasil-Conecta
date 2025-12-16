import React from 'react';
import { ExternalLink, Clock, Building2 } from 'lucide-react';
import { Course } from '../types';

interface CourseCardProps {
  course: Course;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300 flex flex-col h-full overflow-hidden group">
      <div className="relative h-40 overflow-hidden">
        <div className="absolute inset-0 bg-gov-dark/10 group-hover:bg-transparent transition-colors z-10" />
        <img 
          src={course.imageUrl} 
          alt={course.title} 
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-2 right-2 z-20">
          <span className="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-bold text-gov-blue rounded-full shadow-sm">
            {course.category}
          </span>
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex items-center space-x-2 text-gray-500 text-xs mb-2">
          <Building2 className="w-3 h-3" />
          <span className="font-semibold uppercase tracking-wide">{course.provider}</span>
        </div>
        
        <h3 className="text-lg font-bold text-gray-900 mb-2 leading-tight group-hover:text-gov-light transition-colors">
          {course.title}
        </h3>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-grow">
          {course.description}
        </p>

        <div className="pt-4 border-t border-gray-100 flex items-center justify-between mt-auto">
          <div className="flex items-center text-gray-500 text-xs">
            <Clock className="w-3 h-3 mr-1" />
            {course.duration || 'Livre'}
          </div>
          
          <a 
            href={course.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center text-sm font-semibold text-gov-blue hover:text-gov-dark hover:underline decoration-2 underline-offset-2 transition-all"
          >
            Acessar Curso
            <ExternalLink className="w-3 h-3 ml-1" />
          </a>
        </div>
      </div>
    </div>
  );
};