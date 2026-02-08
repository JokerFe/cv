import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { BLOG_POSTS } from '../constants';

const BlogPost: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const post = BLOG_POSTS.find(p => p.id === id) || BLOG_POSTS[0]; // Fallback to first post if not found

  return (
    <div className="min-h-screen pt-24 pb-20 w-full">
        {/* Progress Bar Mockup */}
        <div className="fixed top-0 left-0 w-full h-1 z-50 bg-white/5">
            <div className="h-full bg-primary shadow-[0_0_10px_#00d4ff]" style={{ width: '65%' }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-20 flex gap-12 relative">
            {/* Sidebar Nav */}
            <aside className="hidden xl:flex flex-col items-center sticky top-32 h-fit gap-6 w-20">
                 <Link to="/blog" className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 hover:bg-primary/20 hover:text-primary transition-colors border border-white/10">
                    <span className="material-symbols-outlined text-sm">arrow_back</span>
                </Link>
                <div className="w-0.5 h-20 bg-gradient-to-b from-white/20 to-transparent"></div>
                <div className="group relative">
                    <div className="w-3 h-3 rounded-full bg-primary cursor-pointer shadow-[0_0_10px_#00d4ff]"></div>
                </div>
                 <div className="group relative">
                    <div className="w-3 h-3 rounded-full bg-white/20 hover:bg-white/50 transition-colors cursor-pointer"></div>
                </div>
                 <div className="group relative">
                    <div className="w-3 h-3 rounded-full bg-white/20 hover:bg-white/50 transition-colors cursor-pointer"></div>
                </div>
            </aside>

            {/* Content */}
            <article className="flex-1 max-w-4xl mx-auto">
                 <nav className="flex items-center gap-2 text-gray-500 text-sm mb-8">
                    <Link to="/" className="hover:text-primary transition-colors">Home</Link>
                    <span className="material-symbols-outlined text-xs">chevron_right</span>
                    <Link to="/blog" className="hover:text-primary transition-colors">Blog</Link>
                    <span className="material-symbols-outlined text-xs">chevron_right</span>
                    <span className="text-white truncate max-w-[200px]">{post.title}</span>
                </nav>

                <header className="mb-12">
                    <div className="flex gap-2 mb-6">
                        {post.tags.map(tag => (
                             <span key={tag} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider border border-primary/20">
                                {tag}
                            </span>
                        ))}
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6 text-white">{post.title}</h1>
                    <div className="flex flex-wrap items-center gap-6 text-gray-400 text-sm">
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary">calendar_month</span>
                            <span>Published {post.date}, 2024</span>
                        </div>
                         <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary">schedule</span>
                            <span>{post.readTime}</span>
                        </div>
                         <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary">visibility</span>
                            <span>{post.views} views</span>
                        </div>
                    </div>
                </header>

                <div className="glass-panel rounded-xl p-8 md:p-12 mb-12 border-primary/10">
                    <div className="prose prose-invert max-w-none prose-lg">
                        <p className="text-xl leading-relaxed text-gray-300 mb-8 border-l-4 border-primary pl-6 italic">
                             {post.excerpt}
                        </p>
                        
                        <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 text-white mt-12">
                            <span className="w-8 h-8 rounded bg-primary/20 flex items-center justify-center text-primary text-lg font-mono">01</span>
                            The Foundation of Light
                        </h2>
                        <p className="text-gray-400 leading-relaxed mb-8">
                            At its core, the glass effect relies on three pillars: Transparency, Background Blur, and the Border. The border is crucial—it simulates the physical edge of a glass pane catching light. Without it, the element simply blends into the background noise.
                        </p>

                        <div className="my-10 rounded-xl overflow-hidden border border-white/10 shadow-2xl relative group">
                            <div className="absolute inset-0 bg-primary/10 mix-blend-overlay"></div>
                            {post.image ? <img src={post.image} alt="Visual" className="w-full object-cover aspect-video" /> : <div className="w-full aspect-video bg-gray-800 animate-pulse"></div>}
                            <div className="p-4 bg-black/50 text-xs text-gray-400 text-center italic backdrop-blur-sm absolute bottom-0 w-full">
                                Figure 1: Visualizing depth levels with semi-transparent layers.
                            </div>
                        </div>

                        <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 text-white mt-12">
                            <span className="w-8 h-8 rounded bg-primary/20 flex items-center justify-center text-primary text-lg font-mono">02</span>
                            Code Implementation
                        </h2>
                        <p className="text-gray-400 leading-relaxed mb-6">
                            In modern Tailwind CSS, achieving this effect is remarkably straightforward. Here is the standard utility configuration for a high-performance glass panel:
                        </p>

                        <div className="bg-[#080a14] border-l-4 border-primary rounded-r-lg p-6 font-mono text-sm mb-8 overflow-x-auto shadow-inner">
                            <div className="flex justify-between items-center mb-4 border-b border-white/5 pb-2">
                                <span className="text-gray-500">index.html</span>
                                <span className="material-symbols-outlined text-gray-500 hover:text-white cursor-pointer text-sm">content_copy</span>
                            </div>
                            <pre className="text-gray-300">
                                <span className="text-blue-400">&lt;div</span> <span className="text-purple-400">class=</span><span className="text-green-400">"bg-white/10 backdrop-blur-md border border-white/20 shadow-xl"</span><span className="text-blue-400">&gt;</span>
                                {'\n'}  <span className="text-blue-400">&lt;h3</span> <span className="text-purple-400">class=</span><span className="text-green-400">"text-white font-bold"</span><span className="text-blue-400">&gt;</span>Glass Card<span className="text-blue-400">&lt;/h3&gt;</span>
                                {'\n'}  <span className="text-blue-400">&lt;p&gt;</span>Content goes here...<span className="text-blue-400">&lt;/p&gt;</span>
                                {'\n'}<span className="text-blue-400">&lt;/div&gt;</span>
                            </pre>
                        </div>
                    </div>
                </div>

                <div className="glass-panel rounded-xl p-6 flex items-center gap-6 mb-12 hover:bg-white/5 transition-colors">
                    <div className="w-16 h-16 rounded-full overflow-hidden ring-2 ring-primary/40 ring-offset-2 ring-offset-bg-dark">
                         <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBVnyjy7R0-UFHoFJHbQaB6xGtYiQ5lMndsvRZ56-CTAEPcE6L8OQ5PXYO55IjEiCmGZSyKDfFOpb-Zv529pkxShKJUmMUS-4Wq9ApIJYo8VIZXUmFhK25VOR5T-97neglKkY693S3Wpz4EaCv4iBAcG2rpbMQmDrKFirlQ1IyuN7y2trlLnhrxPDaNK9I4nNxvvscjDZvMpKxV9NNhQcp8ABNLhNz7U9xdz-M7GuPbORZQK0H0Be6rU6GezIJCM6AKT33ZfTSqqAm6" alt="Author" className="w-full h-full object-cover" />
                    </div>
                    <div>
                        <h4 className="font-bold text-lg text-white">Written by Alex Dev</h4>
                        <p className="text-gray-500 text-sm">Senior Front-end Architect & UX Enthusiast. Building the future of the web, one pixel at a time.</p>
                    </div>
                    <button className="ml-auto hidden md:block px-6 py-2 border border-primary text-primary hover:bg-primary hover:text-black transition-all rounded-lg font-medium text-sm">
                        Follow
                    </button>
                </div>

            </article>

            {/* Table of Contents */}
            <aside className="hidden lg:block w-72 sticky top-32 h-fit">
                <div className="glass-panel rounded-xl p-6">
                    <h3 className="text-white font-bold flex items-center gap-2 mb-6 text-sm uppercase tracking-wider">
                        <span className="material-symbols-outlined text-primary">list_alt</span>
                        Table of Contents
                    </h3>
                    <nav className="flex flex-col gap-1">
                        <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg bg-primary/10 text-white border-l-2 border-primary">
                            <span className="text-xs font-mono text-primary">01</span>
                            <span className="text-sm font-medium">Introduction</span>
                        </a>
                        <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 text-gray-400 transition-colors">
                            <span className="text-xs font-mono">02</span>
                            <span className="text-sm font-medium">The Glass Effect</span>
                        </a>
                        <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 text-gray-400 transition-colors">
                            <span className="text-xs font-mono">03</span>
                            <span className="text-sm font-medium">Code Implementation</span>
                        </a>
                    </nav>
                </div>
            </aside>
        </div>
    </div>
  );
};

export default BlogPost;