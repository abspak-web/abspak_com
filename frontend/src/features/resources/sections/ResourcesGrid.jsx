import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { fadeInUp } from '../../../components/motionConfig'
import ResourceFilters from './ResourceFilters'
import ResourceCard from './ResourceCard'
import { resources } from '../data/resources'

export default function ResourcesGrid() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredResources = useMemo(() => {
    let filtered = [...resources]

    // Filter by category
    if (activeFilter !== 'all') {
      filtered = filtered.filter((r) => r.category === activeFilter)
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (r) =>
          r.title.toLowerCase().includes(query) ||
          r.description.toLowerCase().includes(query) ||
          r.type.toLowerCase().includes(query) ||
          r.category.toLowerCase().includes(query)
      )
    }

    return filtered
  }, [activeFilter, searchQuery])

  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 space-y-8">
        <ResourceFilters
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {filteredResources.length === 0 ? (
          <motion.div
            className="text-center py-12"
            variants={fadeInUp()}
            initial="hidden"
            animate="visible"
          >
            <p className="text-slate-500 text-lg">No resources found matching your criteria.</p>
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
              Showing {filteredResources.length} {filteredResources.length === 1 ? 'resource' : 'resources'}
            </motion.div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredResources.map((resource, index) => (
                <ResourceCard key={resource.title} resource={resource} index={index} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  )
}

