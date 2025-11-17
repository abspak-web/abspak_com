import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { fadeInUp } from '../../../components/motionConfig'
import UniversityFilters from './UniversityFilters'
import UniversityCard from './UniversityCard'
import { universityDetails } from '../data/universityDetails'

export default function UniversitiesGrid() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredUniversities = useMemo(() => {
    let filtered = [...universityDetails]

    // Filter by category
    if (activeFilter !== 'all') {
      if (activeFilter === 'modern') {
        filtered = filtered.filter((u) => u.type === 'Modern')
      } else if (activeFilter === 'specialist') {
        filtered = filtered.filter((u) => u.type === 'Specialist')
      } else if (activeFilter === 'top50') {
        filtered = filtered.filter((u) => u.ranking.includes('Top 50'))
      }
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (u) =>
          u.name.toLowerCase().includes(query) ||
          u.location.toLowerCase().includes(query) ||
          u.popularPrograms.some((p) => p.toLowerCase().includes(query)) ||
          u.description.toLowerCase().includes(query)
      )
    }

    return filtered
  }, [activeFilter, searchQuery])

  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 space-y-8">
        <UniversityFilters
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {filteredUniversities.length === 0 ? (
          <motion.div
            className="text-center py-12"
            variants={fadeInUp()}
            initial="hidden"
            animate="visible"
          >
            <p className="text-slate-500 text-lg">No universities found matching your criteria.</p>
            <button
              onClick={() => {
                setActiveFilter('all')
                setSearchQuery('')
              }}
              className="mt-4 text-primary font-semibold hover:underline"
            >
              Clear filters
            </button>
          </motion.div>
        ) : (
          <>
            <motion.div
              className="text-sm text-slate-600"
              variants={fadeInUp()}
              initial="hidden"
              animate="visible"
            >
              Showing {filteredUniversities.length} {filteredUniversities.length === 1 ? 'university' : 'universities'}
            </motion.div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredUniversities.map((university, index) => (
                <UniversityCard key={university.name} university={university} index={index} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  )
}

