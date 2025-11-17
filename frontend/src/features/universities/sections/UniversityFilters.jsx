import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { fadeInUp } from '../../../components/motionConfig'
import { universityCategories } from '../data/universityDetails'

export default function UniversityFilters({ activeFilter, onFilterChange, searchQuery, onSearchChange }) {
  const location = useLocation()
  
  return (
    <motion.section
      key={location.pathname}
      className="py-8 bg-white border-b border-slate-200"
      variants={fadeInUp()}
      initial="hidden"
      animate="visible"
    >
      <div className="max-w-6xl mx-auto px-4 space-y-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search universities by name, location, or program..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </div>
        
        <div className="flex flex-wrap gap-3">
          {universityCategories.map((category) => (
            <button
              key={category.value}
              onClick={() => onFilterChange(category.value)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                activeFilter === category.value
                  ? 'bg-primary text-white shadow-lg'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>
    </motion.section>
  )
}

