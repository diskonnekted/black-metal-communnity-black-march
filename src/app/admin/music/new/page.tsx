'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Save } from 'lucide-react'

interface MusicTrack {
  title: string
  artist: string
  album: string
  genre: string
  duration: string
  description: string
}

export default function MusicForm() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [track, setTrack] = useState<MusicTrack>({
    title: '',
    artist: '',
    album: '',
    genre: 'black metal',
    duration: '',
    description: ''
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch('/api/music', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(track)
      })

      if (response.ok) {
        router.push('/admin')
      } else {
        console.error('Failed to create music track')
      }
    } catch (error) {
      console.error('Error creating music track:', error)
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
            <h1 className="text-2xl font-thin text-gray-300">Add New Music Track</h1>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-gray-900/30 border border-gray-800/50 p-6 rounded-none">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-light text-gray-400 mb-2">
                  Track Title
                </label>
                <input
                  type="text"
                  value={track.title}
                  onChange={(e) => setTrack(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700/50 rounded-none text-gray-300 focus:outline-none focus:border-gray-600 transition-colors"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-light text-gray-400 mb-2">
                  Artist
                </label>
                <input
                  type="text"
                  value={track.artist}
                  onChange={(e) => setTrack(prev => ({ ...prev, artist: e.target.value }))}
                  className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700/50 rounded-none text-gray-300 focus:outline-none focus:border-gray-600 transition-colors"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-light text-gray-400 mb-2">
                  Album
                </label>
                <input
                  type="text"
                  value={track.album}
                  onChange={(e) => setTrack(prev => ({ ...prev, album: e.target.value }))}
                  className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700/50 rounded-none text-gray-300 focus:outline-none focus:border-gray-600 transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-light text-gray-400 mb-2">
                  Genre
                </label>
                <select
                  value={track.genre}
                  onChange={(e) => setTrack(prev => ({ ...prev, genre: e.target.value }))}
                  className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700/50 rounded-none text-gray-300 focus:outline-none focus:border-gray-600 transition-colors"
                >
                  <option value="black metal">Black Metal</option>
                  <option value="death metal">Death Metal</option>
                  <option value="doom metal">Doom Metal</option>
                  <option value="thrash metal">Thrash Metal</option>
                  <option value="heavy metal">Heavy Metal</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-light text-gray-400 mb-2">
                  Duration
                </label>
                <input
                  type="text"
                  value={track.duration}
                  onChange={(e) => setTrack(prev => ({ ...prev, duration: e.target.value }))}
                  placeholder="4:32"
                  className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700/50 rounded-none text-gray-300 focus:outline-none focus:border-gray-600 transition-colors"
                />
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-sm font-light text-gray-400 mb-2">
                Description
              </label>
              <textarea
                value={track.description}
                onChange={(e) => setTrack(prev => ({ ...prev, description: e.target.value }))}
                rows={4}
                className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700/50 rounded-none text-gray-300 focus:outline-none focus:border-gray-600 transition-colors resize-none"
                placeholder="Describe the track, its atmosphere, or any interesting details..."
              />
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
              <span>{isLoading ? 'Saving...' : 'Save Track'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}