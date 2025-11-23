'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import ImageGallery from './ImageGallery'
import { Visit } from '@/lib/supabase'

interface VisitModalProps {
  visit: Visit & { photoUrls?: string[] }
  storeName: string
  isOpen: boolean
  onClose: () => void
}

export default function VisitModal({ visit, storeName, isOpen, onClose }: VisitModalProps) {

  // Handle ESC key to close modal
  useEffect(() => {
    if (isOpen) {
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          onClose()
        }
      }

      window.addEventListener('keydown', handleKeyDown)
      return () => window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg w-auto max-w-[95vw] max-h-[90vh] overflow-y-auto">
        {/* Simple Header */}
        <div className="relative border-b border-gray-100">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 hover:bg-gray-100 rounded-full flex items-center justify-center transition-colors"
          >
            <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Header Content */}
          <div className="p-6 pr-16">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              {storeName}
            </h2>
            <div className="text-sm text-gray-500">
              {new Date(visit.visit_date).toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </div>
          </div>
        </div>

        {/* Photo Gallery */}
        <div className="p-6">
          <ImageGallery
            images={visit.photoUrls || []}
            altPrefix="Visit memory"
          />
        </div>

        {/* Additional Info (if present) */}
        {(visit.notes || visit.products_used) && (
          <div className="px-6 pb-6 border-t border-gray-100 pt-4">
            {visit.notes && (
              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-900 mb-2">Notes</h4>
                <p className="text-sm text-gray-600">{visit.notes}</p>
              </div>
            )}
            {visit.products_used && (
              <div>
                <h4 className="text-sm font-medium text-gray-900 mb-2">Products Used</h4>
                <p className="text-sm text-gray-600">{visit.products_used}</p>
              </div>
            )}
          </div>
        )}

        {/* Click outside to close overlay */}
        <div
          className="absolute inset-0 -z-10"
          onClick={onClose}
        />
      </div>
    </div>
  )
}