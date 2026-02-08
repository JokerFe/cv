import React from 'react';
import { useLocation, Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';

  const scrollToSection = (id: string) => {
    if (!isHome) return; 
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-6 z-50 w-full flex justify-center px-4">
      <div className="glass-panel rounded-full px-6 py-3 flex items-center justify-between w-full max-w-4xl shadow-2xl shadow-primary/5">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="material-symbols-outlined text-primary group-hover:text-white transition-colors">terminal</span>
          <span className="font-bold tracking-tight text-lg text-white">DEV.FS</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
          {isHome ? (
            <>
              <button onClick={() => scrollToSection('home')} className="hover:text-primary transition-colors">Home</button>
              <button onClick={() => scrollToSection('skills')} className="hover:text-primary transition-colors">Skills</button>
              <button onClick={() => scrollToSection('experience')} className="hover:text-primary transition-colors">Experience</button>
              <button onClick={() => scrollToSection('projects')} className="hover:text-primary transition-colors">Projects</button>
            </>
          ) : (
             <Link to="/" className="hover:text-primary transition-colors">Back to Home</Link>
          )}
           <Link to="/blog" className={`hover:text-primary transition-colors ${location.pathname.startsWith('/blog') ? 'text-primary' : ''}`}>Blog</Link>
        </div>

        <button className="bg-primary text-black px-5 py-2 rounded-full text-sm font-bold hover:shadow-[0_0_20px_rgba(0,212,255,0.4)] transition-all transform hover:scale-105">
          Contact
        </button>
      </div>
    </nav>
  );
};

export default Navbar;