
import React from 'react';
import Navbar from './components/Navbar';
import AIAssistant from './components/AIAssistant';
import { SKILLS, PROJECTS, SERVICES, EDUCATION } from './constants';
import { Mail, Github, ArrowRight, ArrowUpRight, Instagram, Linkedin, Twitter, GraduationCap, MapPin, Calendar } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center px-6 md:px-12 pt-20 overflow-hidden">
        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-[1.1fr_1fr] gap-12 items-center relative">
          
          {/* Left Column: Name & Socials */}
          <div className="relative z-10 space-y-10">
            <h1 className="text-7xl md:text-[110px] xl:text-[130px] font-extrabold leading-[0.85] tracking-tighter text-white mb-8 animate-[fadeIn_0.8s_ease-out]">
              Vishveshvar<span className="text-yellow-400">.</span>
            </h1>
            <div className="w-24 h-2 bg-yellow-400 mb-12 animate-[fadeIn_1s_ease-out]"></div>
            
            <div className="flex gap-6 mb-12 animate-[fadeIn_1.2s_ease-out]">
              <a href="https://github.com/Vishvaaz07" target="_blank" className="text-slate-500 hover:text-white transition-all hover:scale-110"><Github className="w-5 h-5" /></a>
              <a href="#" className="text-slate-500 hover:text-white transition-all hover:scale-110"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="text-slate-500 hover:text-white transition-all hover:scale-110"><Instagram className="w-5 h-5" /></a>
            </div>

            <div className="max-w-md animate-[fadeIn_1.3s_ease-out]">
              <div className="flex items-center gap-3 mb-4 text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">
                <span className="w-8 h-[1px] bg-slate-700"></span>
                Introduction
              </div>
              <h2 className="text-2xl md:text-3xl font-bold mb-6 text-slate-200 leading-tight">
                Aspiring Software Developer and Problem Solver.
              </h2>
              <p className="text-slate-400 text-base leading-relaxed mb-8">
                B.Tech CCE freshman driven by curiosity for technology and coding. Actively learning Python, DSA fundamentals, and working toward becoming a skilled software engineer.
              </p>
              <a href="#about" className="inline-flex items-center gap-2 text-yellow-400 font-bold border-b border-yellow-400/20 pb-1 hover:border-yellow-400 transition-all group text-sm uppercase tracking-widest">
                My story <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

          {/* Right Column: Profile & Intro */}
          <div className="relative flex flex-col items-center gap-10 animate-[fadeIn_1.4s_ease-out]">
            {/* Round Profile Picture Holder */}
            <div className="relative flex-shrink-0 group">
              <div className="absolute -inset-1 bg-gradient-to-tr from-yellow-400 to-transparent rounded-full blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
              <div className="relative w-64 h-64 md:w-80 md:h-80 xl:w-96 xl:h-96 rounded-full border-[12px] border-[#16181d] overflow-hidden bg-[#1a1d23] shadow-2xl">
                <img 
                  src="/profile.jpg" 
                  alt="Vishveshvar Portrait" 
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-yellow-400/5 mix-blend-overlay group-hover:bg-transparent transition-colors"></div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-32 bg-[#16181d] px-6 md:px-12 border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-16 text-xs font-bold uppercase tracking-widest text-slate-500">
            <span className="w-8 h-[1px] bg-slate-700"></span>
            Academic Journey
          </div>
          
          <div className="grid lg:grid-cols-2 gap-24">
            <div>
              <h3 className="text-5xl md:text-6xl font-black mb-12 tracking-tighter leading-none">
                Education & <br /> Foundations.
              </h3>
              <p className="text-slate-500 text-lg mb-10 leading-relaxed max-w-md">
                Building a strong technical core through formal education in computer science and engineering.
              </p>
            </div>
            
            <div className="space-y-12">
              {EDUCATION.map((edu, idx) => (
                <div key={idx} className="relative pl-12 border-l border-yellow-400/30 group">
                  {/* Timeline Dot */}
                  <div className="absolute left-[-9px] top-0 w-4 h-4 bg-[#16181d] border-2 border-yellow-400 rounded-full group-hover:scale-150 transition-transform duration-300"></div>
                  
                  <div className="mb-4">
                    <span className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-yellow-400 mb-2">
                      <Calendar className="w-3 h-3" /> {edu.period}
                    </span>
                    <h4 className="text-2xl md:text-3xl font-bold text-white mb-2">{edu.degree}</h4>
                    <div className="flex items-center gap-2 text-slate-400 text-sm font-medium mb-6">
                      <MapPin className="w-4 h-4" /> {edu.institution}, {edu.location}
                    </div>
                  </div>
                  
                  <ul className="space-y-4">
                    {edu.details.map((detail, i) => (
                      <li key={i} className="flex gap-3 text-slate-500 text-sm leading-relaxed">
                        <span className="text-yellow-400 mt-1.5">•</span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Highlight */}
      <section id="services" className="py-32 px-6 md:px-12 bg-[#0f1115]">
        <div className="max-w-7xl mx-auto">
          {/* Section Heading */}
          <div className="flex items-center gap-3 mb-4 text-xs font-bold uppercase tracking-widest text-slate-500">
            <span className="w-8 h-[1px] bg-slate-700"></span>
            Services
          </div>
          <h3 className="text-5xl md:text-6xl font-black mb-24 leading-tight">Solutions I Provide <br/> For Your Vision.</h3>
          
          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-white/5 overflow-hidden">
            {SERVICES.map((service, idx) => (
              <div key={idx} className={`relative p-12 border-white/5 transition-all group overflow-hidden ${idx === 0 ? 'bg-yellow-400 text-black' : 'hover:bg-[#1a1d23] border-l'}`}>
                {/* Background Image */}
                {service.imageUrl && (
                  <img 
                    src={service.imageUrl} 
                    alt={service.title} 
                    className={`absolute inset-0 w-full h-full object-cover grayscale transition-all duration-700 opacity-0 group-hover:opacity-10 group-hover:scale-110 pointer-events-none ${idx === 0 ? 'mix-blend-multiply' : 'mix-blend-screen'}`}
                  />
                )}
                
                <div className="relative z-10">
                  <div className="mb-12 opacity-80 group-hover:scale-110 transition-transform">
                    {service.icon}
                  </div>
                  <h4 className="text-2xl font-black mb-4 uppercase tracking-tight">{service.title}</h4>
                  <p className={idx === 0 ? 'text-black/70 font-medium' : 'text-slate-500 leading-relaxed text-sm'}>{service.description}</p>
                  <div className="mt-8 text-[10px] font-black opacity-40 tracking-[0.2em] uppercase">Service Node 0{idx + 1}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32 bg-[#0f1115] px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-4 text-xs font-bold uppercase tracking-widest text-slate-500">
            <span className="w-8 h-[1px] bg-slate-700"></span>
            Portfolio
          </div>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 gap-6">
            <h3 className="text-5xl md:text-6xl font-black max-w-2xl leading-tight">All Creative Works, Selected projects.</h3>
            <a href="#" className="flex items-center gap-2 text-yellow-400 font-bold group uppercase text-xs tracking-widest">
              View all works <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <div className="grid md:grid-cols-2 gap-12 lg:gap-24">
            {PROJECTS.map((project, idx) => (
              <div key={idx} className={`relative group cursor-pointer ${idx % 2 === 1 ? 'md:mt-32' : ''}`}>
                <div className="aspect-[4/5] bg-[#16181d] rounded-sm overflow-hidden mb-8 relative border border-white/5 group-hover:border-yellow-400/30 transition-all duration-500">
                  {/* Background Project Image */}
                  <img 
                    src={project.imageUrl || 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800'} 
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 opacity-40 group-hover:opacity-60"
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f1115] via-[#0f1115]/20 to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-500"></div>
                  
                  <div className="p-12 flex flex-col justify-center items-center h-full text-center relative z-10">
                    <div className="w-20 h-20 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center mb-8 border border-white/10 group-hover:bg-yellow-400 group-hover:text-black group-hover:scale-110 transition-all duration-500">
                      {project.icon}
                    </div>
                    <h4 className="text-3xl md:text-4xl font-black mb-4 tracking-tighter text-white opacity-0 group-hover:opacity-100 translate-y-8 group-hover:translate-y-0 transition-all duration-700">
                      {project.title}
                    </h4>
                    <div className="flex flex-wrap justify-center gap-2 opacity-0 group-hover:opacity-100 translate-y-8 group-hover:translate-y-0 transition-all duration-700 delay-100">
                      {project.tech.map((t, i) => (
                         <span key={i} className="text-[9px] font-black uppercase tracking-widest px-3 py-1 bg-black/60 backdrop-blur-md border border-white/10 rounded-full text-white">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex justify-between items-start px-2">
                  <div className="flex-1 pr-6">
                    <h5 className="text-xl font-bold uppercase tracking-tight mb-2 group-hover:text-yellow-400 transition-colors">{project.title}</h5>
                    <p className="text-slate-500 text-xs font-medium leading-relaxed max-w-md">{project.description}</p>
                  </div>
                  <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-yellow-400 group-hover:text-black transition-all flex-shrink-0">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-32 bg-[#16181d] px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-16 text-xs font-bold uppercase tracking-widest text-slate-500">
            <span className="w-8 h-[1px] bg-slate-700"></span>
            Expertise
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-12">
            {SKILLS.map((skill, idx) => (
              <div key={idx} className="flex gap-6 group">
                <div className="text-4xl font-black text-white/5 transition-colors group-hover:text-yellow-400/20">0{idx + 1}</div>
                <div>
                  <h4 className="text-xl font-bold mb-3 uppercase tracking-widest group-hover:translate-x-2 transition-transform duration-300">{skill.name}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
                    In-depth command over {skill.name.toLowerCase()} for building scalable software architectures.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview & Direct Contact Block */}
      <section id="about" className="py-32 bg-[#16181d] px-6 md:px-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24">
          <div>
            <div className="flex items-center gap-3 mb-4 text-xs font-bold uppercase tracking-widest text-slate-500">
              <span className="w-8 h-[1px] bg-slate-700"></span>
              Contact
            </div>
            <h3 className="text-4xl md:text-5xl font-extrabold mb-8">
              Any Type Of Query <br />& Discussion.
            </h3>
            <p className="text-slate-500 text-lg mb-10 leading-relaxed max-w-md">
              I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
            </p>
            <a href="mailto:vishvaasathya@gmail.com" className="text-2xl font-bold text-yellow-400 border-b-2 border-yellow-400 pb-2 hover:text-white hover:border-white transition-all">
              vishvaasathya@gmail.com
            </a>
          </div>

          <div className="flex flex-col justify-center">
            <h3 className="text-2xl md:text-3xl font-bold text-slate-300 mb-8 leading-snug italic">
              "You can't use up creativity, the more you use, the more you have in your signifiant mind."
            </h3>
            <div className="flex gap-12 pt-12 border-t border-white/5">
              <div>
                <span className="text-5xl font-extrabold text-yellow-400 block mb-2">05+</span>
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Major Projects</span>
              </div>
              <div>
                <span className="text-5xl font-extrabold text-yellow-400 block mb-2">12+</span>
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Skills Mastered</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="py-32 bg-[#0f1115] px-6 md:px-12">
        <div className="max-w-7xl mx-auto border-t border-white/5 pt-32 text-center">
          <h2 className="text-5xl md:text-8xl font-black mb-12 tracking-tighter leading-none">Let's work together<span className="text-yellow-400">?</span></h2>
          <div className="flex flex-col md:flex-row justify-center gap-12 items-center mb-32">
            <a href="mailto:vishvaasathya@gmail.com" className="text-xl md:text-2xl font-bold hover:text-yellow-400 transition-colors border-b border-transparent hover:border-yellow-400 pb-1">vishvaasathya@gmail.com</a>
            <div className="h-[1px] w-12 bg-white/10 hidden md:block"></div>
            <div className="flex gap-8">
              <a href="#" className="text-slate-500 hover:text-white transition-colors font-bold text-xs uppercase tracking-widest">Github</a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors font-bold text-xs uppercase tracking-widest">Linkedin</a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors font-bold text-xs uppercase tracking-widest">Twitter</a>
            </div>
          </div>
          <div className="text-[10px] font-black text-slate-700 uppercase tracking-[0.5em]">
            © 2025 VISHVESHVAR PORTFOLIO — ENGINEERED WITH PASSION
          </div>
        </div>
      </footer>

      <AIAssistant />
    </div>
  );
};

export default App;
