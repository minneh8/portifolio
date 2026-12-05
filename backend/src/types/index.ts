/**
 * Tipos centrais da API.
 * Se você adicionar um campo novo (ex.: `demoUrl` em Project), declare-o aqui
 * primeiro: o TypeScript vai apontar todos os lugares que precisam ser atualizados.
 */

export type ProjectStatus = 'Em andamento' | 'Finalizado';

/** Categorias usadas pelos botões de filtro do front-end. */
export type ProjectCategory = 'IA & ML' | 'Python' | 'TypeScript/Node' | 'Full Stack';

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  status: ProjectStatus;
  description: string;
  /** Texto exibido no modal: como o projeto funciona por dentro. */
  architecture: string;
  highlights: string[];
  stack: string[];
  categories: ProjectCategory[];
  /** Opcional: link do repositório ou demo. */
  repoUrl?: string;
}

export interface Education {
  id: string;
  institution: string;
  course: string;
  kind: 'Residência' | 'Bacharelado';
  location: string;
  status: string;
  endForecast: string;
  description: string;
  focus: string[];
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
  phone: string;
  whatsapp: string;
}

export interface Profile {
  name: string;
  title: string;
  location: string;
  availability: string;
  objective: string;
  links: SocialLinks;
  languages: { name: string; level: string }[];
  softSkills: string[];
  education: Education[];
}

/** Corpo esperado em POST /api/contact. */
export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface StoredContactMessage extends ContactMessage {
  id: string;
  receivedAt: string;
}
