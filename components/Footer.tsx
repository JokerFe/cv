import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full max-w-5xl mx-auto py-10 border-t border-glass-border flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm mt-20 px-4">
      <p>© 2024 Alex Riverside. Built with precision and passion.</p>
      <div className="flex gap-6">
        <a href="#" className="hover:text-primary transition-colors">Privacy</a>
        <a href="#" className="hover:text-primary transition-colors">Cookies</a>
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-primary transition-colors">Back to Top</button>
      </div>
    </footer>
  );
};

export default Footer;