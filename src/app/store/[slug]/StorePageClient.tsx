'use client'

import { useState } from 'react'
import Image from 'next/image'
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

  // Get unique service names from visits - with fallback to service_id if no service names
  const serviceNamesFromTable = Array.from(new Set(visits.map(visit => visit.service_name).filter(Boolean)))
  const serviceIdsFromVisits = Array.from(new Set(visits.map(visit => visit.service_id).filter(Boolean)))
  let serviceTypes = serviceNamesFromTable.length > 0 ? serviceNamesFromTable : serviceIdsFromVisits

  // Remove demo fallback to see actual data
  // if (serviceTypes.length === 0) {
  //   serviceTypes = ['Haircut', 'Color', 'Styling', 'Manicure']
  // }

  // Debug logging
  console.log('StorePageClient - Visits received:', visits.length)
  console.log('StorePageClient - Service names found:', serviceNamesFromTable)
  console.log('StorePageClient - Service IDs found:', serviceIdsFromVisits)
  console.log('StorePageClient - Using for filter:', serviceTypes)
  console.log('StorePageClient - Sample visit:', visits[0])

  // Filter visits based on selected service type - handle both service names and IDs
  const filteredVisits = selectedServiceType === 'all'
    ? visits
    : visits.filter(visit => {
        // Try service_name first, fallback to service_id
        const serviceValue = visit.service_name || visit.service_id
        return serviceValue === selectedServiceType
      })

  return (
    <>
      <div className="min-h-screen bg-white">
        {/* Modern Instagram-inspired Header */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-lg border-b border-gray-100 z-40">
          <div className="max-w-6xl mx-auto px-4 py-4">
            <div className="flex items-center gap-4">
              {/* Profile Avatar with Instagram-style */}
              {store.avatarUrl && (
                <div className="relative w-16 h-16 rounded-full overflow-hidden flex-shrink-0 ring-4 ring-gradient-to-r ring-pink-100">
                  <img
                    src={store.avatarUrl}
                    alt={`${store.name} avatar`}
                    className="w-full h-full object-cover"
                  />
                  {/* Online indicator */}
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-400 rounded-full border-2 border-white"></div>
                </div>
              )}

              <div className="flex-1 min-w-0 space-y-2">
                {/* Store name */}
                <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
                  {store.name}
                </h1>

                {/* Phone */}
                {store.phone && (
                  <div className="flex items-center gap-2">
                    <span className="text-blue-600">📞</span>
                    <a
                      href={`tel:${store.phone}`}
                      className="text-gray-500 text-sm hover:text-blue-600 transition-colors"
                    >
                      {store.phone}
                    </a>
                  </div>
                )}

                {/* Address */}
                {store.address && (
                  <p className="text-gray-500 text-sm flex items-center gap-2">
                    <span>📍</span>
                    {store.address}
                  </p>
                )}

                {/* Instagram-style stats */}
                <div className="flex items-center gap-6 text-sm pt-1">
                  <div className="flex items-center gap-1">
                    <span className="font-bold text-gray-900">{visits.length}</span>
                    <span className="text-gray-500">posts</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="font-bold text-gray-900">15.2k</span>
                    <span className="text-gray-500">followers</span>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex gap-2">
                <button className="px-6 py-2 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition-colors">
                  Follow
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="max-w-6xl mx-auto px-4">
          {/* Instagram-style Story Highlights */}
          {serviceTypes.length > 0 && (
            <div className="py-6 border-b border-gray-100">
              <div className="flex gap-6 overflow-x-auto scrollbar-hide">
                {/* All Stories highlight */}
                <div className="flex flex-col items-center gap-2 min-w-0">
                  <button
                    onClick={() => setSelectedServiceType('all')}
                    className={`w-20 h-20 rounded-full border-4 flex items-center justify-center text-2xl transition-all ${
                      selectedServiceType === 'all'
                        ? 'border-pink-500 bg-gradient-to-br from-pink-100 to-purple-100'
                        : 'border-gray-200 bg-gray-50 hover:border-gray-300'
                    }`}
                  >
                    ✨
                  </button>
                  <span className="text-xs text-gray-600 font-medium">All</span>
                </div>

                {/* Service type highlights */}
                {serviceTypes.map((serviceType, index) => (
                  <div key={serviceType} className="flex flex-col items-center gap-2 min-w-0">
                    <button
                      onClick={() => setSelectedServiceType(serviceType)}
                      className={`w-20 h-20 rounded-full border-4 flex items-center justify-center text-2xl transition-all ${
                        selectedServiceType === serviceType
                          ? 'border-pink-500 bg-gradient-to-br from-pink-100 to-purple-100'
                          : 'border-gray-200 bg-gray-50 hover:border-gray-300'
                      }`}
                    >
                      {index % 4 === 0 ? '💇‍♀️' : index % 4 === 1 ? '🎨' : index % 4 === 2 ? '💅' : '✂️'}
                    </button>
                    <span className="text-xs text-gray-600 font-medium truncate max-w-20">
                      {serviceType}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Navigation Tabs */}
          <div className="flex justify-center border-b border-gray-100">
            <div className="flex">
              <button className="py-4 border-b-2 border-pink-500 text-pink-600 font-semibold text-sm">
                <span className="flex items-center gap-2">
                  📷 POSTS
                </span>
              </button>
            </div>
          </div>

          {/* Visits Gallery */}
          <div className="py-6">

            {filteredVisits && filteredVisits.length > 0 ? (
                <div className="grid grid-cols-3 gap-1 md:gap-2 relative z-10">
                  {filteredVisits.map((visit, index) => (
                    <div
                      key={visit.id}
                      onClick={() => openVisitModal(visit)}
                      className="group cursor-pointer relative"
                    >
                      {/* Instagram-style Photo Card */}
                      <div className="relative overflow-hidden bg-gray-100 aspect-square">
                        {visit.photoUrls && visit.photoUrls.length > 0 ? (
                          <>
                            <img
                              src={visit.photoUrls[0]}
                              alt={`Visit ${index + 1}`}
                              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                            />

                            {/* Instagram-style overlay on hover */}
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                              <div className="flex items-center gap-4 text-white text-sm font-semibold">
                                {visit.photoUrls.length > 1 && (
                                  <span className="flex items-center gap-1">
                                    <span className="text-lg">📷</span>
                                    {visit.photoUrls.length}
                                  </span>
                                )}
                                <span className="flex items-center gap-1">
                                  <span className="text-lg">💖</span>
                                  {Math.floor((index * 13 + visit.id.charCodeAt(0)) % 80) + 20}
                                </span>
                              </div>
                            </div>

                            {/* Multiple photos indicator */}
                            {visit.photoUrls.length > 1 && (
                              <div className="absolute top-3 right-3 w-5 h-5 flex items-center justify-center">
                                <svg className="w-4 h-4 text-white drop-shadow-lg" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                                </svg>
                              </div>
                            )}

                            {/* Service type badge */}
                            {visit.service_name && (
                              <div className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full">
                                {visit.service_name}
                              </div>
                            )}
                          </>
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
                            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : visits && visits.length > 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <p>No visits found for "{selectedServiceType}"</p>
                </div>
              ) : (
                <div className="text-center py-12 text-gray-500">
                  <p>No visits yet</p>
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