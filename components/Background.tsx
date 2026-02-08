import React from 'react';

const Background: React.FC = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-[-1]">
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] animate-float opacity-30" />
      <div className="absolute bottom-[10%] right-[-10%] w-[600px] h-[600px] bg-accent/20 rounded-full blur-[120px] animate-float opacity-30" style={{ animationDelay: '2s' }} />
      <div className="absolute top-[40%] left-[20%] w-[300px] h-[300px] bg-indigo-500/10 rounded-full blur-[100px] animate-float opacity-20" style={{ animationDelay: '4s' }} />
      <div 
        className="absolute inset-0 opacity-[0.4]"
        style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.03) 1px, transparent 0)`,
            backgroundSize: '32px 32px'
        }}
      />
    </div>
  );
};

export default Background;