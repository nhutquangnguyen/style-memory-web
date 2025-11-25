'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Store, Visit } from '@/lib/supabase'
import VisitModal from '@/components/VisitModal'

interface StorePageClientProps {
  store: Store & { coverUrl?: string; avatarUrl?: string }
  visits: (Visit & { photoUrls?: string[] })[]
}

export default function StorePageClient({ store, visits }: StorePageClientProps) {
  const [selectedVisit, setSelectedVisit] = useState<(Visit & { photoUrls?: string[] }) | null>(null)
  const [selectedServiceType, setSelectedServiceType] = useState<string>('all')

  const openVisitModal = (visit: Visit & { photoUrls?: string[] }) => {
    setSelectedVisit(visit)
  }

  const closeVisitModal = () => {
    setSelectedVisit(null)
  }

  // Get unique service names from visits
  const serviceNamesFromTable = Array.from(new Set(visits.map(visit => visit.service_name).filter((name): name is string => Boolean(name))))
  const serviceIdsFromVisits = Array.from(new Set(visits.map(visit => visit.service_id).filter((id): id is string => Boolean(id))))
  const serviceTypes: string[] = serviceNamesFromTable.length > 0 ? serviceNamesFromTable : serviceIdsFromVisits

  // Filter visits based on selected service type
  const filteredVisits = selectedServiceType === 'all'
    ? visits
    : visits.filter(visit => {
        const serviceValue = visit.service_name || visit.service_id
        return serviceValue === selectedServiceType
      })

  return (
    <>
      <div className="min-h-screen bg-white pt-16">
        {/* Header */}
        <div className="sticky top-16 bg-white/95 backdrop-blur-lg border-b border-stone-100 z-40">
          <div className="max-w-6xl mx-auto px-6 py-4">
            <div className="flex items-center gap-4">
              {/* Back Button */}
              <Link
                href="/"
                className="p-2 -ml-2 hover:bg-stone-100 rounded-lg transition-colors"
              >
                <svg className="w-5 h-5 text-stone-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
                </svg>
              </Link>

              {/* Avatar */}
              {store.avatarUrl ? (
                <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 border border-stone-200">
                  <img
                    src={store.avatarUrl}
                    alt={`${store.name} avatar`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-stone-400 font-medium">
                    {store.name.charAt(0)}
                  </span>
                </div>
              )}

              <div className="flex-1 min-w-0">
                <h1 className="text-lg font-medium text-stone-900 truncate">
                  {store.name}
                </h1>
                <div className="flex items-center gap-3 text-sm text-stone-500">
                  {store.address && (
                    <span className="truncate">{store.address}</span>
                  )}
                  {store.phone && (
                    <>
                      <span>•</span>
                      <a href={`tel:${store.phone}`} className="hover:text-stone-900 transition-colors">
                        {store.phone}
                      </a>
                    </>
                  )}
                </div>
              </div>

              {/* Stats */}
              <div className="hidden sm:flex items-center gap-1 text-sm">
                <span className="font-medium text-stone-900">{visits.length}</span>
                <span className="text-stone-500">works</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-6xl mx-auto px-6">
          {/* Service Filters */}
          {serviceTypes.length > 0 && (
            <div className="py-6 border-b border-stone-100">
              <div className="flex gap-2 overflow-x-auto scrollbar-hide">
                <button
                  onClick={() => setSelectedServiceType('all')}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                    selectedServiceType === 'all'
                      ? 'bg-stone-900 text-white'
                      : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                  }`}
                >
                  All
                </button>
                {serviceTypes.map((serviceType) => (
                  <button
                    key={serviceType}
                    onClick={() => setSelectedServiceType(serviceType)}
                    className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                      selectedServiceType === serviceType
                        ? 'bg-stone-900 text-white'
                        : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                    }`}
                  >
                    {serviceType}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Gallery Grid */}
          <div className="py-6">
            {filteredVisits && filteredVisits.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
                {filteredVisits.map((visit, index) => (
                  <div
                    key={visit.id}
                    onClick={() => openVisitModal(visit)}
                    className="group cursor-pointer relative"
                  >
                    <div className="relative overflow-hidden bg-stone-100 aspect-square rounded-lg">
                      {visit.photoUrls && visit.photoUrls.length > 0 ? (
                        <>
                          <img
                            src={visit.photoUrls[0]}
                            alt={`Visit ${index + 1}`}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />

                          {/* Hover Overlay */}
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />

                          {/* Multiple photos indicator */}
                          {visit.photoUrls.length > 1 && (
                            <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-md flex items-center gap-1">
                              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                              </svg>
                              {visit.photoUrls.length}
                            </div>
                          )}

                          {/* Service badge */}
                          {visit.service_name && (
                            <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur-sm text-stone-700 text-xs px-2 py-1 rounded-md">
                              {visit.service_name}
                            </div>
                          )}
                        </>
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <svg className="w-8 h-8 text-stone-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : visits && visits.length > 0 ? (
              <div className="text-center py-16 text-stone-500">
                <p>No works found for "{selectedServiceType}"</p>
              </div>
            ) : (
              <div className="text-center py-16 text-stone-500">
                <svg className="w-12 h-12 text-stone-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <p>No works yet</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Visit Modal */}
      {selectedVisit && (
        <VisitModal
          visit={selectedVisit}
          storeName={store.name}
          isOpen={!!selectedVisit}
          onClose={closeVisitModal}
        />
      )}
    </>
  )
}
