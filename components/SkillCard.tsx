import React from 'react';
import { Skill } from '../types';

interface SkillCardProps {
  skill: Skill;
}

const SkillCard: React.FC<SkillCardProps> = ({ skill }) => {
  return (
    <div className="group relative glass-panel p-6 rounded-2xl transition-all duration-300 hover:-translate-y-2 hover:bg-white/5 hover:border-primary/50 cursor-default">
      <div className="flex justify-between items-start mb-4">
        <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-primary/50 transition-colors">
          <img src={skill.icon} alt={skill.name} className="w-8 h-8 object-contain" />
        </div>
        <span className="material-symbols-outlined text-gray-600 group-hover:text-primary transition-colors">open_in_full</span>
      </div>
      
      <h3 className="text-xl font-bold mb-2 text-white">{skill.name}</h3>
      <p className="text-gray-400 text-sm leading-relaxed mb-6 min-h-[40px]">
        {skill.description}
      </p>
      
      <div className="flex items-center justify-between mt-auto">
        <div className="flex -space-x-2">
          {skill.tags.map((tag, idx) => (
            <div 
                key={idx}
                className="w-8 h-8 rounded-full border border-bg-dark bg-[#232323] flex items-center justify-center text-[10px] font-bold text-gray-300"
            >
                {tag}
            </div>
          ))}
        </div>
        <span className="text-xs font-bold text-primary opacity-0 group-hover:opacity-100 transition-opacity translate-x-[-10px] group-hover:translate-x-0 duration-300">
          EXPLORE SPECS →
        </span>
      </div>
    </div>
  );
};

export default SkillCard;