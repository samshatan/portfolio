import { motion } from 'motion/react';
import { OrnateWrapper } from '../components/OrnateWrapper';

const strengths = [
  {
    title: "Problem Solver",
    desc: "I enjoy breaking down complex problems and finding practical solutions that work in the real world.",
    rarity: "Core skill",
    color: "text-amber-700 border-amber-300 bg-amber-50"
  },
  { 
    title: "Front-end Builder", 
    desc: "React, JavaScript, TypeScript, HTML, CSS, and Tailwind CSS form the core of my interface work.", 
    rarity: "Primary craft",
    color: "text-orange-600 border-orange-300 bg-orange-50"
  },
  { 
    title: "Component Thinker", 
    desc: "I like turning repeated interface patterns into reusable pieces that stay easy to understand and extend.", 
    rarity: "Design habit",
    color: "text-purple-700 border-purple-300 bg-purple-50"
  },
  { 
    title: "Full-stack Curious", 
    desc: "Alongside front-end work, I explore Node.js, Express, MongoDB, Spring, and Python to understand the wider application.", 
    rarity: "Growing range",
    color: "text-blue-700 border-blue-300 bg-blue-50"
  },
  { 
    title: "Always Learning", 
    desc: "I keep developing through practice, reading, experimentation, and projects that make new concepts tangible.", 
    rarity: "Daily practice",
    color: "text-emerald-700 border-emerald-300 bg-emerald-50"
  }
];

const achievements = [
  {
    title: "LeetCode",
    detail: "500+ problems solved · Contest rating 1828 · Top 7.34% globally",
    note: "40 contests",
  },
  {
    title: "365-Day Streak",
    detail: "Earned the 365-day streak badge on LeetCode.",
    note: "LeetCode",
  },
  {
    title: "Data Structures & Algorithms",
    detail: "Solved 1,000+ DSA problems across LeetCode, CSES, and other platforms.",
    note: "1,000+ solved",
  },
  {
    title: "RIFT Hackathon Finalist",
    detail: "Finalist at a national-level hackathon organized by Physics Wallah.",
    note: "2026",
  },
];

export function Achievements() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col gap-6"
    >
      <header className="text-center mb-6">
        <h1 className="text-4xl mb-2 text-amber-950 fantasy-font">Achievements & Strengths</h1>
        <p className="text-amber-800 italic">Milestones, practice, and the principles behind my projects.</p>
      </header>

      <BannerPanel title="Milestones">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {achievements.map((achievement) => (
            <article key={achievement.title} className="satchel-card flex-col !items-stretch">
              <div className="flex justify-between items-start gap-3">
                <h3 className="fantasy-font text-lg text-amber-950">{achievement.title}</h3>
                <span className="text-xs text-amber-800 whitespace-nowrap">{achievement.note}</span>
              </div>
              <p className="text-sm text-gray-800 leading-relaxed">{achievement.detail}</p>
            </article>
          ))}
        </div>
      </BannerPanel>

      <h2 className="text-2xl text-amber-950 fantasy-font text-center">Strengths</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {strengths.map((achieve, idx) => (
          <OrnateWrapper key={idx} className={`p-6 flex flex-col gap-3 transition-transform hover:scale-105 ${achieve.color.split(' ')[2]}`}>
            <div className="flex justify-between items-start mb-2">
              <h3 className="fantasy-font text-xl text-amber-950 font-bold">{achieve.title}</h3>
            </div>
            <span className={`text-xs px-2 py-1 rounded border font-bold self-start uppercase tracking-wider ${achieve.color}`}>
              {achieve.rarity}
            </span>
            <p className="text-sm text-gray-800 mt-2">{achieve.desc}</p>
          </OrnateWrapper>
        ))}
      </div>
    </motion.div>
  );
}
