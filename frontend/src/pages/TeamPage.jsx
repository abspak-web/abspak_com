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
          <div className="mt-6 flex items-center justify-center md:justify-start gap-4">
            <div className="w-20 h-1 bg-secondary" />
            {ceo.instagram && (
              <a
                href={ceo.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${ceo.name} on Instagram`}
                className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-secondary transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
                <span>@zafaraliabs</span>
              </a>
            )}
          </div>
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
