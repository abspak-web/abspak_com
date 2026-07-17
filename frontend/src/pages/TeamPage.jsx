import React from 'react';
import { teamData } from '../data/teamData';

const TeamCard = ({ member }) => (
  <div className="group relative overflow-hidden rounded-xl bg-white border border-slate-200 p-6 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
    <div className="relative mb-6 aspect-square overflow-hidden rounded-lg">
      <img 
        src={member.image} 
        alt={member.name} 
        className="h-full w-full object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-500"
      />
    </div>
    
    <div className="text-center">
      <h3 className="text-lg font-bold text-primary mb-1">
        {member.name}
      </h3>
      <p className="text-xs font-semibold tracking-widest text-secondary uppercase">
        {member.role}
      </p>
    </div>
  </div>
);

const CEOCard = ({ ceo }) => (
  <div className="relative overflow-hidden rounded-2xl bg-white border border-slate-100 p-8 md:p-12 mb-20 shadow-xl">
    {/* Subtle brand accent */}
    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary via-secondary to-primary" />
    
    <div className="relative flex flex-col md:flex-row gap-12 items-center">
      <div className="w-64 md:w-80 shrink-0">
        <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-slate-50 flex items-center justify-center">
          <img 
            src={ceo.image} 
            alt={ceo.name} 
            className="h-full w-full object-contain"
          />
        </div>
      </div>
      
      <div className="flex-1 space-y-6 text-center md:text-left">
        <div>
          <h1 className="text-3xl md:text-5xl font-bold text-primary mb-3">
            {ceo.name}
          </h1>
          <p className="text-lg md:text-xl font-bold text-secondary tracking-[0.2em] uppercase">
            {ceo.role}
          </p>
        </div>
        
        <div className="relative">
          <p className="text-xl md:text-2xl text-slate-600 italic leading-relaxed font-light">
            "{ceo.words}"
          </p>
          <div className="mt-6 w-20 h-1 bg-secondary mx-auto md:mx-0" />
        </div>
      </div>
    </div>
  </div>
);

export default function TeamPage() {
  const ceo = teamData.find(m => m.isCEO);
  const staff = teamData.filter(m => !m.isCEO);

  return (
    <div className="pt-32 pb-24 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <header className="text-center mb-20">
          <h2 className="text-secondary font-bold tracking-[0.4em] uppercase mb-4 text-sm">Professional Team</h2>
          <h1 className="text-4xl md:text-6xl font-bold text-primary">Meet Our Leadership</h1>
          <div className="mt-6 h-1 w-24 bg-primary mx-auto rounded-full" />
        </header>

        {ceo && <CEOCard ceo={ceo} />}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 justify-center max-w-5xl mx-auto">
          {staff.map(member => (
            <TeamCard key={member.id} member={member} />
          ))}
        </div>
      </div>
    </div>
  );
}
