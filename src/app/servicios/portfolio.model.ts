export interface Proyecto {
  name: string;
  year: string;
  description?: string;
  stack: string[];
  image?: string;
  imageAlt?: string;
  link?: string;
  code?: string;
  featured?: boolean;
}

export interface Experiencia {
  role: string;
  place: string;
  period: string;
  current?: boolean;
  tasks: string[];
}

export interface GrupoSkills {
  group: string;
  note?: string;
  items: string[];
}

export interface Educacion {
  career: string;
  school: string;
  period: string;
  status: string;
}

export interface Curso {
  title: string;
  school: string;
  start: string;
  description: string;
}

export interface Idioma {
  name: string;
  level: string;
}

export interface Portfolio {
  proyectos: Proyecto[];
  experiencia: Experiencia[];
  skills: GrupoSkills[];
  educacion: Educacion[];
  cursos: Curso[];
  languages: Idioma[];
}
