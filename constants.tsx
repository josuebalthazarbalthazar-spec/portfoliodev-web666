import React from 'react';
import { Project, Experience, Skill } from './types';
import { 
  Code, 
  Layout, 
  Database, 
  Server, 
  Smartphone, 
  Globe, 
  Cpu, 
  Layers 
} from 'lucide-react';

export const PERSONAL_INFO = {
  name: "João Silva",
  role: "Engenheiro de Software Senior",
  tagline: "Transformando ideias complexas em experiências digitais elegantes.",
  about: "Sou um desenvolvedor apaixonado com mais de 8 anos de experiência na criação de aplicações web escaláveis. Especializado em ecossistema React, TypeScript e arquitetura de nuvem. Meu objetivo é construir software que não apenas funcione perfeitamente, mas que também encante os usuários.",
  email: "contato@joaosilva.dev",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  location: "São Paulo, Brasil"
};

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "EcoTrack Analytics",
    description: "Dashboard de análise de dados ambientais em tempo real para monitoramento de emissões de carbono em grandes indústrias.",
    image: "https://picsum.photos/seed/ecotrack/800/600",
    tags: ["React", "D3.js", "Node.js", "AWS"],
    demoUrl: "#",
    repoUrl: "#"
  },
  {
    id: 2,
    title: "Nexus Commerce",
    description: "Plataforma de e-commerce headless de alta performance com integração de pagamentos e gestão de inventário automatizada.",
    image: "https://picsum.photos/seed/nexus/800/600",
    tags: ["Next.js", "GraphQL", "Stripe", "Tailwind"],
    demoUrl: "#",
    repoUrl: "#"
  },
  {
    id: 3,
    title: "TaskFlow AI",
    description: "Gerenciador de tarefas inteligente que utiliza processamento de linguagem natural para organizar prioridades automaticamente.",
    image: "https://picsum.photos/seed/taskflow/800/600",
    tags: ["TypeScript", "Gemini API", "Firebase", "PWA"],
    demoUrl: "#",
    repoUrl: "#"
  }
];

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    role: "Senior Frontend Engineer",
    company: "TechNova Solutions",
    period: "2021 - Presente",
    description: "Liderando a equipe de frontend na migração de arquitetura monolítica para micro-frontends. Melhoria de 40% na performance do Core Web Vitals."
  },
  {
    id: 2,
    role: "Full Stack Developer",
    company: "Creative Digital Agency",
    period: "2018 - 2021",
    description: "Desenvolvimento de aplicações web completas para clientes internacionais. Implementação de CI/CD pipelines e testes automatizados."
  },
  {
    id: 3,
    role: "Junior Web Developer",
    company: "StartUp Inc.",
    period: "2016 - 2018",
    description: "Colaboração no desenvolvimento de interfaces responsivas e manutenção de APIs RESTful."
  }
];

export const SKILLS: Skill[] = [
  { name: "React / Next.js", level: 95, category: 'frontend', icon: <Code size={20} /> },
  { name: "TypeScript", level: 90, category: 'frontend', icon: <Code size={20} /> },
  { name: "Tailwind CSS", level: 95, category: 'frontend', icon: <Layout size={20} /> },
  { name: "Node.js", level: 85, category: 'backend', icon: <Server size={20} /> },
  { name: "PostgreSQL", level: 80, category: 'backend', icon: <Database size={20} /> },
  { name: "AWS / Cloud", level: 75, category: 'tools', icon: <Globe size={20} /> },
  { name: "AI Integration", level: 70, category: 'tools', icon: <Cpu size={20} /> },
  { name: "System Design", level: 85, category: 'tools', icon: <Layers size={20} /> },
];
