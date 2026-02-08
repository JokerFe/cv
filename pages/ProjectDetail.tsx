import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PROJECTS } from '../constants';

const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const project = PROJECTS.find(p => p.id === id) || PROJECTS[0];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 lg:p-12 backdrop-blur-md bg-black/80 animate-in fade-in duration-300">
        <div className="glass-panel w-full max-w-7xl h-full max-h-[850px] rounded-3xl flex flex-col md:flex-row overflow-hidden relative shadow-[0_0_50px_rgba(0,0,0,0.8)] border-primary/20">
            {/* Close Button */}
            <button 
                onClick={() => navigate('/')}
                className="absolute top-6 right-6 z-50 size-11 flex items-center justify-center rounded-full bg-black/40 hover:bg-white/10 text-white border border-white/10 backdrop-blur-md transition-all hover:scale-110"
            >
                <span className="material-symbols-outlined text-2xl">close</span>
            </button>

            {/* Left: Visuals */}
            <div className="w-full md:w-1/2 h-full relative border-r border-white/10 overflow-hidden bg-black/20 group">
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105" style={{ backgroundImage: `url('${project.image}')` }}></div>
                <div className="absolute inset-0 bg-gradient-to-tr from-black/90 via-transparent to-black/20 pointer-events-none"></div>
                
                {/* Thumbnails */}
                <div className="absolute bottom-10 left-10 right-10 flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                     <div className="shrink-0 size-24 rounded-xl glass-panel p-1 cursor-pointer border-primary shadow-[0_0_10px_rgba(0,212,255,0.3)]">
                        <div className="w-full h-full bg-cover rounded-lg" style={{ backgroundImage: `url('${project.image}')` }}></div>
                    </div>
                     <div className="shrink-0 size-24 rounded-xl glass-panel p-1 cursor-pointer hover:border-white/40 transition-colors opacity-60 hover:opacity-100">
                        <div className="w-full h-full bg-cover rounded-lg" style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAgFKyWCZ_pzYthigpLQL_nuA4EwJBZJhv8OxaUdzcQhTepLSriNMC1avAVuFN_BsB8I3zsA_7LLcwjdsWJmpaPd5AwRcHXihubDZ9qwpOUf2zrdT2SBadubNVLi10SCHQE3274CP6BcVUmiy1lBbhSze8Cdx4zsaPIk99JSuAfb0Vld_U29_qZPKrbL67SGoy9sMqTgPNwQMX-TinCRpuQKcnnI153Jl_d8tppNlemQPRS0V2R7VaTT4L2CJpJwQt1CrXwwip54GKO')` }}></div>
                    </div>
                </div>

                <div className="absolute top-10 left-10">
                    <span className="px-4 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-primary/30 text-primary text-xs font-bold uppercase tracking-widest flex items-center gap-2 shadow-lg">
                        <span className="size-2 rounded-full bg-primary animate-pulse"></span>
                        Live Case Study
                    </span>
                </div>
            </div>

            {/* Right: Details */}
            <div className="w-full md:w-1/2 h-full flex flex-col p-10 lg:p-16 overflow-y-auto bg-gradient-to-b from-[#0a0a0c] to-black">
                <div className="mb-12">
                    <div className="flex items-center gap-4 mb-4">
                        <span className="text-primary text-sm font-bold tracking-[0.3em] uppercase">Featured Work</span>
                        <div className="h-px flex-1 bg-gradient-to-r from-primary/50 to-transparent"></div>
                    </div>
                    <h1 className="text-4xl lg:text-6xl font-black leading-tight tracking-tighter text-white mb-6">
                        {project.title}
                    </h1>
                    <div className="flex items-center gap-6 text-sm">
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary text-lg">calendar_today</span>
                            <span className="text-gray-400 font-medium">Q4 2023</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary text-lg">person</span>
                            <span className="text-gray-400 font-medium">Lead Developer</span>
                        </div>
                    </div>
                </div>

                <div className="mb-12">
                    <h3 className="text-gray-500 text-xs font-bold uppercase tracking-[0.2em] mb-6">Key Statistics</h3>
                    <div className="grid grid-cols-2 gap-4">
                        {project.stats.map(stat => (
                             <div key={stat.label} className="glass-panel p-4 rounded-xl border-white/5 bg-white/5">
                                <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                                <div className="text-xs text-gray-500 uppercase tracking-widest">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                 <div className="space-y-8 text-gray-300 leading-relaxed mb-12">
                    <div className="relative pl-6 border-l-2 border-primary/50">
                        <p className="text-lg italic text-white/90">
                            "Revolutionizing decentralized node monitoring with sub-100ms latency and high-fidelity 3D visualization."
                        </p>
                    </div>
                    <p>
                        {project.longDescription || project.description}
                    </p>
                    
                    <div>
                        <h4 className="text-white font-bold mb-6 flex items-center gap-3 text-lg">
                            <span className="material-symbols-outlined text-primary">verified</span>
                            Key Contributions
                        </h4>
                        <ul className="space-y-5">
                            <li className="flex gap-4">
                                <div className="mt-1.5 size-2 rounded-full bg-primary shadow-[0_0_10px_#00d4ff] shrink-0"></div>
                                <p>Architected a custom <span className="text-white font-medium">WebWorker-based</span> data processing layer to offload heavy calculations.</p>
                            </li>
                            <li className="flex gap-4">
                                <div className="mt-1.5 size-2 rounded-full bg-primary shadow-[0_0_10px_#00d4ff] shrink-0"></div>
                                <p>Designed a modular design system using Tailwind and CSS Variables.</p>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-auto grid grid-cols-1 sm:grid-cols-2 gap-4 pt-10 border-t border-white/10">
                    <button className="flex items-center justify-center gap-3 h-14 rounded-2xl bg-gradient-to-r from-primary to-accent text-black font-bold transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-primary/20">
                        <span className="material-symbols-outlined">rocket_launch</span>
                        Launch Project
                    </button>
                    <button className="flex items-center justify-center gap-3 h-14 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold transition-all hover:border-white/30">
                        <span className="material-symbols-outlined text-2xl">code</span>
                        GitHub Repo
                    </button>
                </div>

            </div>
        </div>
    </div>
  );
};

export default ProjectDetail;