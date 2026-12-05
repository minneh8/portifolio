/**
 * CAMADA DE DADOS
 * ----------------------------------------------------------------------------
 * Tudo o que aparece no portfólio vem daqui. Para ADICIONAR UM PROJETO, copie um
 * objeto do array `projects`, troque os campos e salve (o `tsx watch` recarrega).
 *
 * CONECTAR UM BANCO REAL NO FUTURO (PostgreSQL / MySQL):
 *  1. Instale o driver (ex.: `npm i pg` ou `npm i mysql2`) ou um ORM (Prisma / Drizzle).
 *  2. Crie as tabelas `projects`, `skill_categories`, `education`, `contact_messages`.
 *  3. Troque o conteúdo das funções `getProjects()`, `getSkills()`, `getProfile()` e
 *     `saveContactMessage()` (em controllers/contact.controller.ts) por queries.
 *     Os controllers só dependem dessas funções, então o resto do código não muda.
 */
import type { Education, Profile, Project, SkillCategory } from '../types';

export const education: Education[] = [
  {
    id: 'eldorado',
    institution: 'Instituto Eldorado',
    course: 'Residência em Inteligência Artificial',
    kind: 'Residência',
    location: 'Campinas, SP',
    status: 'Cursando',
    endForecast: 'Abr/2027',
    description:
      'Foco prático em Machine Learning, Deep Learning, Análise Exploratória de Dados (EDA) e arquitetura de agentes inteligentes.',
    focus: ['Machine Learning', 'Deep Learning', 'EDA', 'Agentes de IA'],
  },
  {
    id: 'puc',
    institution: 'PUC-Campinas',
    course: 'Bacharelado em Engenharia de Software',
    kind: 'Bacharelado',
    location: 'Campinas, SP',
    status: 'Cursando',
    endForecast: 'Dez/2029',
    description:
      'Foco em arquitetura de software, desenvolvimento full stack, modelagem de bancos de dados e qualidade de código.',
    focus: ['Arquitetura de software', 'Full stack', 'Banco de dados', 'Qualidade de código'],
  },
];

export const projects: Project[] = [
  {
    id: 'glaux',
    title: 'Glaux',
    subtitle: 'Plataforma de apoio aos estudos',
    status: 'Em andamento',
    description:
      'Plataforma web full stack para organização da rotina universitária. Usa uma arquitetura de multiagentes de IA que analisam datas e conteúdos da plataforma da faculdade para gerar questões personalizadas de estudo.',
    architecture:
      'Cada agente tem uma responsabilidade única. Um agente lê datas e prazos (provas, entregas) e define o que estudar primeiro. Outro lê os conteúdos publicados na plataforma da faculdade e extrai os tópicos. Um terceiro cruza as duas informações e gera questões sob medida para o aluno. As etapas se comunicam por APIs, e o front-end em JavaScript mostra o resultado na rotina de estudos.',
    highlights: [
      'Arquitetura de multiagentes de IA, um agente por tarefa',
      'Questões personalizadas a partir de datas e conteúdos reais da faculdade',
      'Aplicação full stack integrada por APIs',
    ],
    stack: ['Python', 'JavaScript', 'HTML', 'CSS', 'Agentes de IA', 'APIs', 'Deep Learning', 'Redes Neurais'],
    categories: ['IA & ML', 'Python', 'Full Stack'],
  },
  {
    id: 'duat',
    title: 'DUAT',
    subtitle: 'Verificador de notícias com IA',
    status: 'Finalizado',
    description:
      'Aplicação web full stack com um modelo de IA que avalia a veracidade de notícias por análise linguística, estimulando o pensamento crítico e guiando o usuário na tomada de decisão.',
    architecture:
      'O usuário envia o texto de uma notícia pelo front-end. A API repassa o texto ao modelo, que analisa a linguagem (estilo, escolhas de palavras, padrões típicos de desinformação) e devolve uma avaliação de veracidade. O resultado vem acompanhado de pontos de atenção para o usuário refletir antes de decidir em que acreditar. O modelo combina técnicas de Machine Learning supervisionado e não supervisionado.',
    highlights: [
      'Análise linguística para avaliar a veracidade do texto',
      'Machine Learning supervisionado e não supervisionado',
      'Interface que incentiva o pensamento crítico',
    ],
    stack: ['Python', 'JavaScript', 'HTML', 'CSS', 'Machine Learning', 'APIs'],
    categories: ['IA & ML', 'Python', 'Full Stack'],
  },
  {
    id: 'workflow',
    title: 'WorkFlow',
    subtitle: 'Aplicação web full stack',
    status: 'Finalizado',
    description:
      'Sistema web completo com front-end, back-end e persistência estruturada em banco de dados, com controle de versão rigoroso no GitHub.',
    architecture:
      'Back-end em Node.js com TypeScript expõe os dados, e o front-end em HTML, CSS e JavaScript consome essa API. As informações ficam em banco de dados com estrutura definida. O desenvolvimento seguiu um fluxo disciplinado de commits e branches no GitHub.',
    highlights: [
      'Front-end, back-end e banco de dados integrados',
      'Back-end tipado com TypeScript',
      'Histórico de versões organizado no GitHub',
    ],
    stack: ['TypeScript', 'Node.js', 'JavaScript', 'HTML', 'CSS', 'Banco de Dados'],
    categories: ['TypeScript/Node', 'Full Stack'],
  },
  {
    id: 'votacao',
    title: 'Sistema de Votação',
    subtitle: 'Back-end em Python com MySQL',
    status: 'Finalizado',
    description:
      'Aplicação back-end em Python integrada a um banco de dados relacional MySQL, com versionamento no GitHub.',
    architecture:
      'A aplicação em Python concentra as regras de votação e conversa com um banco MySQL por meio de consultas SQL. O esquema relacional garante a consistência dos dados, e o código é versionado com Git e GitHub.',
    highlights: [
      'Integração Python + MySQL',
      'Modelagem relacional e consultas SQL',
      'Versionamento com Git/GitHub',
    ],
    stack: ['Python', 'MySQL', 'SQL', 'Git/GitHub'],
    categories: ['Python'],
  },
];

export const skills: SkillCategory[] = [
  {
    category: 'IA & Dados',
    items: ['Machine Learning', 'Deep Learning', 'Agentes de IA', 'Análise Exploratória de Dados (EDA)', 'Bibliotecas Python'],
  },
  { category: 'Linguagens', items: ['Python', 'TypeScript', 'JavaScript', 'C'] },
  { category: 'Web & Back-end', items: ['Node.js', 'HTML5', 'CSS3', 'REST APIs'] },
  { category: 'Bancos de Dados', items: ['SQL', 'MySQL', 'Oracle'] },
  { category: 'Ferramentas', items: ['Git', 'GitHub', 'VS Code', 'Visual Studio'] },
];

export const profile: Profile = {
  name: 'Lucas Freitas Minneh',
  title: 'Engenheiro de Software & Inteligência Artificial',
  location: 'Campinas, SP',
  availability: 'Disponível para estágio presencial/híbrido em Campinas ou remoto',
  objective:
    'Estágio em Desenvolvimento de Software com foco em Inteligência Artificial, atuando na criação de soluções de IA (Machine Learning, Deep Learning e agentes inteligentes) integradas a APIs e bancos de dados, aplicando conhecimentos em Python, TypeScript/JavaScript, SQL e engenharia de software.',
  links: {
    github: 'https://github.com/minneh8',
    linkedin: 'https://linkedin.com/in/lucasminneh',
    email: 'lucasminneh270508@gmail.com',
    phone: '(15) 99137-7861',
    whatsapp: 'https://wa.me/5515991377861',
  },
  languages: [
    { name: 'Português', level: 'Nativo' },
    { name: 'Inglês', level: 'C1 — Avançado' },
  ],
  softSkills: [
    'Liderança',
    'Trabalho em equipe',
    'Flexibilidade',
    'Organização',
    'Proatividade',
    'Comunicação clara',
    'Escuta ativa',
  ],
  education,
};

/* Funções de acesso: troque o corpo delas por queries quando usar um banco real. */
export const getProjects = async (): Promise<Project[]> => projects;
export const getSkills = async (): Promise<SkillCategory[]> => skills;
export const getProfile = async (): Promise<Profile> => profile;
