import React from 'react';
import Navbar from './components/Navbar';
import AIChat from './components/AIChat';
import { PERSONAL_INFO, PROJECTS, SKILLS, EXPERIENCE } from './constants';
import { ArrowRight, ExternalLink, Github, Mail, MapPin, Download, CheckCircle2, Linkedin, Send } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-darker text-slate-300 relative overflow-hidden">
      {/* Background decoration */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-secondary/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-32 left-1/3 w-96 h-96 bg-purple-500/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-4000"></div>
      </div>

      <Navbar />

      <main>
        {/* HERO SECTION */}
        <section id="about" className="min-h-screen flex items-center justify-center pt-20 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row items-center">
            <div className="flex-1 text-center md:text-left space-y-8">
              <div className="inline-block px-4 py-1.5 rounded-full border border-slate-700 bg-slate-900/50 backdrop-blur-sm text-sm font-medium text-primary mb-4">
                👋 Olá, eu sou {PERSONAL_INFO.name}
              </div>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-tight">
                Criando o futuro <br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                  linha por linha.
                </span>
              </h1>
              <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto md:mx-0 leading-relaxed">
                {PERSONAL_INFO.tagline}
                <br className="hidden md:block" /> {PERSONAL_INFO.about}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <a href="#projects" className="px-8 py-4 bg-primary text-white rounded-full font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/25 flex items-center justify-center">
                  Ver Projetos <ArrowRight className="ml-2 w-5 h-5" />
                </a>
                <a href="#contact" className="px-8 py-4 bg-slate-800 text-white rounded-full font-semibold hover:bg-slate-700 transition-all border border-slate-700 flex items-center justify-center">
                  Entrar em Contato
                </a>
              </div>
            </div>
            
            {/* Abstract Tech Visual */}
            <div className="flex-1 mt-12 md:mt-0 flex justify-center relative">
              <div className="relative w-80 h-80 md:w-96 md:h-96">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary to-secondary rounded-full opacity-20 blur-2xl animate-pulse"></div>
                <img 
                  src="https://picsum.photos/seed/developer/500/500" 
                  alt="Developer Profile" 
                  className="relative z-10 w-full h-full object-cover rounded-3xl rotate-3 hover:rotate-0 transition-all duration-500 border-2 border-slate-700 shadow-2xl grayscale hover:grayscale-0"
                />
                
                {/* Floating Cards */}
                <div className="absolute -left-10 top-10 glass p-4 rounded-xl border-l-4 border-primary shadow-xl z-20 animate-bounce" style={{ animationDuration: '3s' }}>
                  <span className="text-2xl font-bold text-white">8+</span>
                  <p className="text-xs text-slate-400">Anos de XP</p>
                </div>
                
                <div className="absolute -right-5 bottom-10 glass p-4 rounded-xl border-l-4 border-secondary shadow-xl z-20 animate-bounce" style={{ animationDuration: '4s' }}>
                  <span className="text-2xl font-bold text-white">50+</span>
                  <p className="text-xs text-slate-400">Projetos</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="py-24 relative bg-slate-900/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Habilidades Técnicas</h2>
              <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {SKILLS.map((skill, index) => (
                <div key={index} className="glass p-6 rounded-2xl hover:border-primary/50 transition-colors group">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-slate-800 rounded-lg text-primary group-hover:text-white group-hover:bg-primary transition-colors">
                      {skill.icon}
                    </div>
                    <span className="text-sm font-bold text-slate-500">{skill.level}%</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{skill.name}</h3>
                  <div className="w-full bg-slate-800 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-1000" 
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Projetos em Destaque</h2>
              <p className="text-slate-400 max-w-2xl mx-auto">Uma seleção dos meus trabalhos mais recentes, demonstrando capacidade de resolver problemas reais.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {PROJECTS.map((project) => (
                <div key={project.id} className="group relative bg-card border border-slate-800 rounded-2xl overflow-hidden hover:border-slate-600 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2">
                  <div className="relative h-48 overflow-hidden">
                    <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors z-10"></div>
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                    <p className="text-slate-400 text-sm mb-4 line-clamp-3">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag, i) => (
                        <span key={i} className="px-2 py-1 bg-slate-800 text-xs text-slate-300 rounded-md border border-slate-700">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-4">
                      {project.demoUrl && (
                        <a href={project.demoUrl} className="flex items-center text-sm font-medium text-white hover:text-primary transition-colors">
                          <ExternalLink size={16} className="mr-1" /> Live Demo
                        </a>
                      )}
                      {project.repoUrl && (
                        <a href={project.repoUrl} className="flex items-center text-sm font-medium text-slate-400 hover:text-white transition-colors">
                          <Github size={16} className="mr-1" /> Code
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section id="experience" className="py-24 bg-slate-900/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row gap-12">
              <div className="md:w-1/3">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 sticky top-24">
                  Jornada Profissional
                </h2>
                <p className="text-slate-400 mb-8">
                  Minha trajetória através de empresas e projetos que moldaram minha carreira.
                </p>
                <button className="flex items-center gap-2 px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors border border-slate-700">
                  <Download size={18} /> Download CV
                </button>
              </div>

              <div className="md:w-2/3 space-y-8">
                {EXPERIENCE.map((exp) => (
                  <div key={exp.id} className="relative pl-8 border-l-2 border-slate-800 hover:border-primary transition-colors duration-300">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-900 border-2 border-primary"></div>
                    <div className="mb-1 text-sm font-mono text-primary">{exp.period}</div>
                    <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                    <div className="text-lg text-slate-400 mb-2">{exp.company}</div>
                    <p className="text-slate-400 leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="glass rounded-3xl p-8 md:p-12 border border-slate-700">
              <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-white mb-4">Vamos Trabalhar Juntos?</h2>
                <p className="text-slate-400">
                  Estou sempre aberto a novas oportunidades e desafios interessantes.
                  Mande uma mensagem e vamos conversar sobre seu projeto.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-slate-800/50 rounded-lg text-primary">
                      <Mail size={24} />
                    </div>
                    <div>
                      <h4 className="text-white font-medium">Email</h4>
                      <a href={`mailto:${PERSONAL_INFO.email}`} className="text-slate-400 hover:text-primary transition-colors">
                        {PERSONAL_INFO.email}
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-slate-800/50 rounded-lg text-secondary">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="text-white font-medium">Localização</h4>
                      <p className="text-slate-400">{PERSONAL_INFO.location}</p>
                    </div>
                  </div>

                  <div className="pt-6">
                    <h4 className="text-white font-medium mb-4">Redes Sociais</h4>
                    <div className="flex space-x-4">
                      <a href={PERSONAL_INFO.github} className="p-3 bg-slate-800 rounded-lg hover:bg-slate-700 hover:text-white transition-colors text-slate-400">
                        <Github size={20} />
                      </a>
                      <a href={PERSONAL_INFO.linkedin} className="p-3 bg-slate-800 rounded-lg hover:bg-slate-700 hover:text-white transition-colors text-slate-400">
                        <Linkedin size={20} />
                      </a>
                    </div>
                  </div>
                </div>

                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-400 mb-1">Nome</label>
                    <input type="text" id="name" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="Seu nome" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-400 mb-1">Email</label>
                    <input type="email" id="email" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="seu@email.com" />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-400 mb-1">Mensagem</label>
                    <textarea id="message" rows={4} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="Olá, gostaria de conversar sobre..."></textarea>
                  </div>
                  <button type="submit" className="w-full bg-gradient-to-r from-primary to-secondary text-white font-bold py-3 px-4 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                    <Send size={18} /> Enviar Mensagem
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-8 border-t border-slate-800 text-center text-slate-500 text-sm">
        <p>&copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. Todos os direitos reservados.</p>
        <p className="mt-2 flex items-center justify-center gap-1">
          Feito com <span className="text-red-500">❤</span> usando React, Tailwind & Gemini
        </p>
      </footer>

      <AIChat />
    </div>
  );
}

export default App;