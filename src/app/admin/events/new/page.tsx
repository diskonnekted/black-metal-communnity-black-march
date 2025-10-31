'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Save, X } from 'lucide-react'

interface Event {
  id?: string
  title: string
  description: string
  date: string
  location: string
  venue: string
  price: string
  status: string
  bands: string[]
}

export default function EventForm() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [event, setEvent] = useState<Event>({
    title: '',
    description: '',
    date: '',
    location: '',
    venue: '',
    price: '',
    status: 'upcoming',
    bands: ['']
  })

  const [newBand, setNewBand] = useState('')

  const handleAddBand = () => {
    if (newBand.trim()) {
      setEvent(prev => ({
        ...prev,
        bands: [...prev.bands, newBand.trim()]
      }))
      setNewBand('')
    }
  }

  const handleRemoveBand = (index: number) => {
    setEvent(prev => ({
      ...prev,
      bands: prev.bands.filter((_, i) => i !== index)
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch('/api/events', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...event,
          bands: event.bands.filter(band => band.trim())
        })
      })

      if (response.ok) {
        router.push('/admin')
      } else {
        console.error('Failed to create event')
      }
    } catch (error) {
      console.error('Error creating event:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-950 text-gray-400">
      <div className="max-w-4xl mx-auto p-6">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => router.push('/admin')}
              className="text-gray-500 hover:text-gray-300 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-2xl font-thin text-gray-300">Add New Event</h1>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-gray-900/30 border border-gray-800/50 p-6 rounded-none">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-light text-gray-400 mb-2">
                  Event Title
                </label>
                <input
                  type="text"
                  value={event.title}
                  onChange={(e) => setEvent(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700/50 rounded-none text-gray-300 focus:outline-none focus:border-gray-600 transition-colors"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-light text-gray-400 mb-2">
                  Date
                </label>
                <input
                  type="datetime-local"
                  value={event.date}
                  onChange={(e) => setEvent(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700/50 rounded-none text-gray-300 focus:outline-none focus:border-gray-600 transition-colors"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-light text-gray-400 mb-2">
                  Location
                </label>
                <input
                  type="text"
                  value={event.location}
                  onChange={(e) => setEvent(prev => ({ ...prev, location: e.target.value }))}
                  className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700/50 rounded-none text-gray-300 focus:outline-none focus:border-gray-600 transition-colors"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-light text-gray-400 mb-2">
                  Venue
                </label>
                <input
                  type="text"
                  value={event.venue}
                  onChange={(e) => setEvent(prev => ({ ...prev, venue: e.target.value }))}
                  className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700/50 rounded-none text-gray-300 focus:outline-none focus:border-gray-600 transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-light text-gray-400 mb-2">
                  Price
                </label>
                <input
                  type="text"
                  value={event.price}
                  onChange={(e) => setEvent(prev => ({ ...prev, price: e.target.value }))}
                  className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700/50 rounded-none text-gray-300 focus:outline-none focus:border-gray-600 transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-light text-gray-400 mb-2">
                  Status
                </label>
                <select
                  value={event.status}
                  onChange={(e) => setEvent(prev => ({ ...prev, status: e.target.value }))}
                  className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700/50 rounded-none text-gray-300 focus:outline-none focus:border-gray-600 transition-colors"
                >
                  <option value="upcoming">Upcoming</option>
                  <option value="ongoing">Ongoing</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-sm font-light text-gray-400 mb-2">
                Description
              </label>
              <textarea
                value={event.description}
                onChange={(e) => setEvent(prev => ({ ...prev, description: e.target.value }))}
                rows={4}
                className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700/50 rounded-none text-gray-300 focus:outline-none focus:border-gray-600 transition-colors resize-none"
              />
            </div>
          </div>

          <div className="bg-gray-900/30 border border-gray-800/50 p-6 rounded-none">
            <label className="block text-sm font-light text-gray-400 mb-4">
              Bands / Lineup
            </label>
            
            <div className="space-y-3">
              {event.bands.map((band, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <input
                    type="text"
                    value={band}
                    onChange={(e) => {
                      const newBands = [...event.bands]
                      newBands[index] = e.target.value
                      setEvent(prev => ({ ...prev, bands: newBands }))
                    }}
                    className="flex-1 px-4 py-2 bg-gray-800/50 border border-gray-700/50 rounded-none text-gray-300 focus:outline-none focus:border-gray-600 transition-colors"
                    placeholder="Band name"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveBand(index)}
                    className="text-gray-500 hover:text-red-500 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
              
              <div className="flex items-center space-x-3">
                <input
                  type="text"
                  value={newBand}
                  onChange={(e) => setNewBand(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddBand())}
                  className="flex-1 px-4 py-2 bg-gray-800/50 border border-gray-700/50 rounded-none text-gray-300 focus:outline-none focus:border-gray-600 transition-colors"
                  placeholder="Add new band"
                />
                <button
                  type="button"
                  onClick={handleAddBand}
                  className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-none transition-colors"
                >
                  Add
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end space-x-4">
            <button
              type="button"
              onClick={() => router.push('/admin')}
              className="px-6 py-2 border border-gray-700 hover:bg-gray-800/50 text-gray-400 rounded-none transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex items-center space-x-2 px-6 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-none transition-colors disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              <span>{isLoading ? 'Saving...' : 'Save Event'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}