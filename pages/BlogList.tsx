import React from 'react';
import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../constants';

const BlogList: React.FC = () => {
  return (
    <div className="w-full max-w-6xl mx-auto px-6 md:px-12 pt-32 pb-20 flex flex-col md:flex-row gap-16">
      {/* Sidebar Timeline */}
      <aside className="hidden md:block w-48 flex-shrink-0 relative">
        <div className="sticky top-32">
            <div className="absolute left-4 top-2 w-[2px] h-[600px] bg-gradient-to-b from-indigo-500 to-accent opacity-30"></div>
            <div className="relative z-10 flex flex-col gap-12">
                <div className="flex flex-col gap-6">
                    <div className="flex items-center gap-4">
                        <div className="size-8 rounded-full bg-indigo-500/20 border-2 border-indigo-500 flex items-center justify-center shadow-[0_0_10px_rgba(99,102,241,0.5)]">
                            <div className="size-2 rounded-full bg-white shadow-[0_0_8px_white]"></div>
                        </div>
                        <span className="text-lg font-bold text-white">2024</span>
                    </div>
                    <div className="flex flex-col gap-8 ml-4 pl-0.5">
                        {['October', 'August', 'June', 'May'].map((month, i) => (
                             <div key={month} className={`flex items-center gap-4 group cursor-pointer ${i === 0 ? 'text-primary' : 'text-gray-500 hover:text-white transition-colors'}`}>
                                <div className={`size-2 rounded-full ${i === 0 ? 'bg-primary shadow-[0_0_8px_#00d4ff]' : 'bg-white/20 group-hover:bg-white/50'}`}></div>
                                <span className="text-sm font-medium tracking-widest uppercase">{month}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1">
        <header className="mb-12 border-b border-white/10 pb-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-5xl font-bold tracking-tight text-white flex items-center gap-4 mb-2">
                        DevLog <span className="text-primary text-base font-mono bg-primary/10 px-3 py-1 rounded border border-primary/20 tracking-normal">v2.0.4</span>
                    </h1>
                    <p className="text-gray-400 text-lg max-w-xl">
                        Front-end engineering, UI physics, and modern web architecture. Exploring the boundaries of digital interfaces.
                    </p>
                </div>
                <div className="flex items-center gap-3 bg-white/5 rounded-lg p-1 border border-white/10 w-fit">
                    <input className="bg-transparent border-none focus:ring-0 text-sm w-48 placeholder:text-white/30 px-3 py-2" placeholder="Search articles..." type="text"/>
                    <button className="p-2 bg-primary/10 text-primary rounded-md hover:bg-primary/20 transition-colors">
                        <span className="material-symbols-outlined text-lg">search</span>
                    </button>
                </div>
            </div>
        </header>

        <div className="space-y-8">
            {BLOG_POSTS.map((post) => (
                <article key={post.id} className="glass-panel rounded-xl p-8 group hover:border-primary/30 hover:bg-white/5 transition-all duration-300">
                    <div className="flex justify-between items-start mb-4">
                        <div className="flex gap-2 flex-wrap">
                            {post.tags.map(tag => (
                                <span key={tag} className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-primary/10 text-primary border border-primary/20">
                                    {tag}
                                </span>
                            ))}
                        </div>
                        <span className="text-xs text-gray-500 font-mono">{post.date} • {post.readTime}</span>
                    </div>
                    <Link to={`/blog/${post.id}`} className="block group-hover:translate-x-1 transition-transform duration-300">
                         <h2 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">
                            {post.title}
                        </h2>
                    </Link>
                    <p className="text-gray-400 mb-6 leading-relaxed">
                        {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                        <div className="flex gap-4 text-gray-500">
                            <div className="flex items-center gap-1.5 text-xs">
                                <span className="material-symbols-outlined text-sm">visibility</span>
                                <span>{post.views}</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-xs">
                                <span className="material-symbols-outlined text-sm">chat_bubble</span>
                                <span>{post.comments}</span>
                            </div>
                        </div>
                        <Link to={`/blog/${post.id}`} className="flex items-center gap-2 text-sm font-bold text-primary hover:gap-3 transition-all">
                            READ ARTICLE <span className="material-symbols-outlined text-sm">arrow_forward</span>
                        </Link>
                    </div>
                </article>
            ))}

            <div className="flex justify-center pt-8">
                <button className="px-8 py-3 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all text-sm font-bold tracking-widest flex items-center gap-3">
                    LOAD MORE POSTS <span className="material-symbols-outlined text-base">expand_more</span>
                </button>
            </div>
        </div>
      </div>

      {/* Right Sidebar */}
      <aside className="hidden xl:block w-72 space-y-8">
        <div className="glass-panel rounded-xl p-6">
            <h3 className="text-sm font-bold tracking-widest uppercase mb-6 text-gray-500">Currently Learning</h3>
            <ul className="space-y-4">
                <li className="flex items-center gap-3">
                    <div className="size-2 rounded-full bg-primary shadow-[0_0_5px_#00d4ff]"></div>
                    <span className="text-sm text-gray-300">Rust for WebAssembly</span>
                </li>
                <li className="flex items-center gap-3">
                    <div className="size-2 rounded-full bg-primary/40"></div>
                    <span className="text-sm text-gray-300">Three.js Shaders</span>
                </li>
                <li className="flex items-center gap-3">
                    <div className="size-2 rounded-full bg-primary/40"></div>
                    <span className="text-sm text-gray-300">Edge Computing Patterns</span>
                </li>
            </ul>
        </div>

        <div className="glass-panel rounded-xl p-6 bg-primary/5 border-primary/20">
            <h3 className="text-sm font-bold tracking-widest uppercase mb-4 text-primary">Newsletter</h3>
            <p className="text-xs text-gray-400 mb-6">Receive deep-dives on UI physics and performance optimizations every two weeks.</p>
            <div className="space-y-3">
                <input className="w-full bg-black/40 border border-white/10 rounded px-4 py-2 text-sm focus:border-primary focus:ring-0 text-white" placeholder="email@address.com" type="email"/>
                <button className="w-full bg-primary text-black font-bold py-2 rounded text-sm hover:brightness-110 transition-all">SUBSCRIBE</button>
            </div>
        </div>
      </aside>
    </div>
  );
};

export default BlogList;