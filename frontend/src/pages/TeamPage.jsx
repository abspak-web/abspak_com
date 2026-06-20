import React from 'react';
import { teamData } from '../data/teamData';

const TeamCard = ({ member }) => (
  <div className="group relative overflow-hidden rounded-2xl bg-slate-900/50 border border-slate-800 p-6 transition-all duration-500 hover:border-green-500/50 hover:shadow-[0_0_30px_rgba(34,197,94,0.15)]">
    <div className="relative mb-6 aspect-square overflow-hidden rounded-xl">
      <img 
        src={member.image} 
        alt={member.name} 
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </div>
    
    <div className="space-y-2">
      <h3 className="text-xl font-bold text-white transition-colors duration-300 group-hover:text-green-400">
        {member.name}
      </h3>
      <p className="text-sm font-medium tracking-wider text-green-500 uppercase">
        {member.role}
      </p>
    </div>
  </div>
);

const CEOCard = ({ ceo }) => (
  <div className="relative overflow-hidden rounded-3xl bg-slate-950 border border-slate-800 p-8 md:p-12 mb-16 shadow-2xl">
    {/* Decorative background accent */}
    <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-green-500/10 rounded-full blur-[100px]" />
    
    <div className="relative flex flex-col md:flex-row gap-10 items-center">
      <div className="w-full md:w-1/3 shrink-0">
        <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl border border-slate-800">
          <img 
            src={ceo.image} 
            alt={ceo.name} 
            className="h-full w-full object-cover"
          />
        </div>
      </div>
      
      <div className="flex-1 space-y-6">
        <div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-2">{ceo.name}</h1>
          <p className="text-lg md:text-xl font-semibold text-green-500 tracking-widest uppercase">
            {ceo.role}
          </p>
        </div>
        
        <div className="relative">
          <svg className="absolute -top-6 -left-6 w-12 h-12 text-slate-800" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H11.017V21H14.017ZM5.017 21V12H3.017C2.46472 12 2.017 11.5523 2.017 11V9C2.017 8.44772 2.46472 8 3.017 8H7.017C7.56928 8 8.017 8.44772 8.017 9V15C8.017 15.5523 7.56928 16 7.017 16H4.017C4.017 17.1046 4.91243 18 6.017 18L6.017 21H5.017Z" />
          </svg>
          <p className="text-xl md:text-2xl text-slate-300 italic leading-relaxed pt-4">
            "{ceo.words}"
          </p>
        </div>
      </div>
    </div>
  </div>
);

export default function TeamPage() {
  const ceo = teamData.find(m => m.isCEO);
  const staff = teamData.filter(m => !m.isCEO);

  return (
    <div className="pt-32 pb-24 bg-[#0a0a0b] min-h-screen">
      {/* Background Dot Pattern */}
      <div className="fixed inset-0 pointer-events-none opacity-20" 
           style={{ backgroundImage: 'radial-gradient(circle, #22c55e 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
      
      <div className="max-w-7xl mx-auto px-4 relative">
        <header className="text-center mb-16">
          <h2 className="text-green-500 font-bold tracking-[0.3em] uppercase mb-4">Leadership</h2>
          <h1 className="text-4xl md:text-6xl font-bold text-white">Our Dedicated Team</h1>
        </header>

        {ceo && <CEOCard ceo={ceo} />}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {staff.map(member => (
            <TeamCard key={member.id} member={member} />
          ))}
        </div>
      </div>
    </div>
  );
}
