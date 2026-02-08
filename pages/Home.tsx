import React from 'react';
import { Link } from 'react-router-dom';
import { SKILLS, EXPERIENCE, PROJECTS } from '../constants';
import SkillCard from '../components/SkillCard';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col items-center w-full">
      {/* Hero Section */}
      <section id="home" className="w-full max-w-5xl mt-32 px-4 mb-20">
        <div className="glass-panel rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-10 relative overflow-hidden">
          <div className="flex-1 space-y-6 relative z-10">
            <div className="space-y-2">
              <span className="text-primary font-bold tracking-widest uppercase text-xs border border-primary/30 px-3 py-1 rounded-full bg-primary/10">
                Available for Hire
              </span>
              <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                Alex <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-white to-accent text-glow">Riverside</span>
              </h1>
              <p className="text-gray-400 text-lg max-w-md leading-relaxed">
                Crafting high-performance digital experiences with a focus on immersive aesthetics and fluid interactions.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-4">
              <Link to="/blog" className="bg-primary text-black px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:scale-105 transition-transform shadow-[0_0_20px_rgba(0,212,255,0.3)]">
                <span className="material-symbols-outlined text-[20px]">rss_feed</span>
                View My Blog
              </Link>
              <button className="glass-panel px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-white/10 transition-colors">
                <span className="material-symbols-outlined text-[20px]">code</span>
                View Github
              </button>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-full blur opacity-30 group-hover:opacity-60 transition duration-1000"></div>
            <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-2 border-white/10 group-hover:border-primary/50 transition-colors">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBVnyjy7R0-UFHoFJHbQaB6xGtYiQ5lMndsvRZ56-CTAEPcE6L8OQ5PXYO55IjEiCmGZSyKDfFOpb-Zv529pkxShKJUmMUS-4Wq9ApIJYo8VIZXUmFhK25VOR5T-97neglKkY693S3Wpz4EaCv4iBAcG2rpbMQmDrKFirlQ1IyuN7y2trlLnhrxPDaNK9I4nNxvvscjDZvMpKxV9NNhQcp8ABNLhNz7U9xdz-M7GuPbORZQK0H0Be6rU6GezIJCM6AKT33ZfTSqqAm6" 
                alt="Profile" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <div className="w-full max-w-5xl px-4 grid grid-cols-2 md:grid-cols-4 gap-4 mb-24">
        {[
          { label: 'Years Exp', value: '5+' },
          { label: 'Projects', value: '40+' },
          { label: 'Awards', value: '12' },
          { label: 'Success', value: '100%' },
        ].map((stat, i) => (
          <div key={i} className="glass-panel p-6 rounded-2xl text-center hover:bg-white/5 transition-colors">
            <div className={`text-3xl font-bold ${i % 2 === 0 ? 'text-primary' : 'text-accent'}`}>{stat.value}</div>
            <div className="text-xs text-gray-500 uppercase tracking-widest mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Skills Section */}
      <section id="skills" className="w-full max-w-5xl px-4 mb-24 space-y-8">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold">Tech Stack</h2>
            <p className="text-gray-500 text-sm mt-2">Interactive tiles ready for technical deep-dives</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILLS.map((skill) => (
            <SkillCard key={skill.name} skill={skill} />
          ))}
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="w-full max-w-5xl px-4 mb-24 space-y-12">
        <h2 className="text-3xl md:text-4xl font-bold">Professional Path</h2>
        <div className="relative">
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 timeline-line -translate-x-[1px]"></div>
            
            {EXPERIENCE.map((exp, index) => (
                <div key={exp.id} className={`relative flex flex-col md:flex-row items-start md:items-center gap-8 mb-16 ${index % 2 === 0 ? '' : 'md:flex-row-reverse'}`}>
                     <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                        <div 
                            className={`glass-panel p-6 rounded-2xl inline-block w-full md:w-auto text-left border-l-4 transition-all hover:translate-x-1 ${
                                exp.color === 'primary' ? 'border-l-indigo-500 hover:border-l-primary' : 'border-l-pink-500 hover:border-l-accent'
                            }`}
                        >
                            <span className={`text-xs font-bold uppercase tracking-widest ${exp.color === 'primary' ? 'text-primary' : 'text-accent'}`}>
                                {exp.period}
                            </span>
                            <h3 className="text-xl font-bold mt-1">{exp.role}</h3>
                            <p className="text-gray-400 font-medium mb-3">{exp.company}</p>
                            <ul className="text-gray-500 text-sm space-y-2 list-disc list-inside">
                                {exp.description.map((desc, i) => (
                                    <li key={i}>{desc}</li>
                                ))}
                            </ul>
                        </div>
                     </div>
                     
                     <div className="absolute left-6 md:left-1/2 w-4 h-4 rounded-full -translate-x-1/2 z-10 border-2 border-white/20 shadow-[0_0_15px_currentColor]" style={{ backgroundColor: exp.color === 'primary' ? '#4f46e5' : '#ec4899', color: exp.color === 'primary' ? '#4f46e5' : '#ec4899' }}></div>
                     <div className="md:w-1/2"></div>
                </div>
            ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="w-full max-w-5xl px-4 mb-24 space-y-8">
        <div className="flex items-center justify-between">
            <h3 className="text-3xl font-bold">Signature Projects</h3>
            <a href="#" className="text-primary text-sm font-bold flex items-center gap-1 hover:gap-2 transition-all">
                All Work <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PROJECTS.map((project, idx) => (
                <div key={project.id} className="group relative h-[400px] rounded-3xl overflow-hidden glass-panel border-white/10 hover:border-primary/50 transition-all duration-500">
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/90 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8 translate-y-4 group-hover:translate-y-0">
                        <div className="flex gap-2 mb-4">
                            {project.tags.map(tag => (
                                <span key={tag} className={`text-[10px] px-3 py-1 rounded-full font-bold uppercase border ${idx === 0 ? 'bg-primary/20 text-primary border-primary/40' : 'bg-accent/20 text-accent-pink border-accent/40 text-accent'}`}>
                                    {tag}
                                </span>
                            ))}
                        </div>
                        <h4 className="text-3xl font-bold text-white mb-2">{project.title}</h4>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">{project.description}</p>
                        <div className="flex gap-4">
                            <Link 
                                to={`/project/${project.id}`}
                                className={`px-4 py-2 rounded-lg text-xs font-bold hover:scale-105 transition-transform text-black ${idx === 0 ? 'bg-primary' : 'bg-accent'}`}
                            >
                                Case Study
                            </Link>
                            <button className="glass-panel px-4 py-2 rounded-lg text-xs font-bold border-white/20 hover:bg-white/10 transition-colors">
                                Live Demo
                            </button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="w-full max-w-5xl px-4 mb-20">
        <div className="glass-panel rounded-3xl p-8 md:p-16 text-center space-y-8 relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/10 blur-[100px] rounded-full"></div>
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-accent/10 blur-[100px] rounded-full"></div>
            
            <div className="max-w-xl mx-auto space-y-4 relative z-10">
                <h2 className="text-4xl font-bold">Let's create something <span className="text-primary text-glow">extraordinary</span></h2>
                <p className="text-gray-400">Interested in collaborating? My inbox is always open for new opportunities and creative challenges.</p>
            </div>
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 relative z-10">
                <a href="mailto:hello@alexriverside.dev" className="bg-primary text-black px-10 py-5 rounded-2xl font-bold text-lg hover:shadow-[0_0_40px_rgba(0,212,255,0.4)] transition-all flex items-center gap-3 hover:scale-105">
                    <span className="material-symbols-outlined">send</span>
                    hello@alexriverside.dev
                </a>
                <div className="flex gap-4">
                    <button className="w-16 h-16 rounded-2xl glass-panel flex items-center justify-center hover:text-primary transition-colors hover:border-primary/50 text-gray-400">
                        <span className="material-symbols-outlined text-[28px]">link</span>
                    </button>
                    <button className="w-16 h-16 rounded-2xl glass-panel flex items-center justify-center hover:text-primary transition-colors hover:border-primary/50 text-gray-400">
                        <span className="material-symbols-outlined text-[28px]">code_off</span>
                    </button>
                </div>
            </div>
        </div>
      </section>
    </div>
  );
};

export default Home;