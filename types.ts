export enum Category {
  TI = 'Tecnologia',
  BUSINESS = 'Negócios & Empreendedorismo',
  LANGUAGES = 'Idiomas',
  SOFT_SKILLS = 'Soft Skills',
  ADMIN = 'Administração Pública',
  HEALTH = 'Saúde',
  INDUSTRY = 'Indústria',
  OTHER = 'Outros'
}

export interface Course {
  id: string;
  title: string;
  provider: string; // e.g., "Fundação Bradesco", "EV.G"
  description: string;
  category: Category;
  url: string;
  imageUrl?: string;
  duration?: string; // e.g., "40h"
  // Novos campos para a "aba explicativa"
  strengths: string;
  benefits: string[];
}

export interface FilterState {
  search: string;
  category: Category | 'Todos';
}

export interface AiRecommendation {
  title: string;
  platform: string;
  description: string;
  estimatedDuration: string;
}