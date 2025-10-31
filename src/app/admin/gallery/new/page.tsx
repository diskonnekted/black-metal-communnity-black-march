'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Save, Image as ImageIcon } from 'lucide-react'

interface GalleryImage {
  title: string
  description: string
  imageUrl: string
  tags: string
  featured: boolean
}

export default function GalleryForm() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [image, setImage] = useState<GalleryImage>({
    title: '',
    description: '',
    imageUrl: '',
    tags: '',
    featured: false
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch('/api/gallery', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(image)
      })

      if (response.ok) {
        router.push('/admin')
      } else {
        console.error('Failed to create gallery image')
      }
    } catch (error) {
      console.error('Error creating gallery image:', error)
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
            <h1 className="text-2xl font-thin text-gray-300">Add New Gallery Image</h1>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-gray-900/30 border border-gray-800/50 p-6 rounded-none">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-light text-gray-400 mb-2">
                  Image Title
                </label>
                <input
                  type="text"
                  value={image.title}
                  onChange={(e) => setImage(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700/50 rounded-none text-gray-300 focus:outline-none focus:border-gray-600 transition-colors"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-light text-gray-400 mb-2">
                  Image URL
                </label>
                <input
                  type="url"
                  value={image.imageUrl}
                  onChange={(e) => setImage(prev => ({ ...prev, imageUrl: e.target.value }))}
                  className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700/50 rounded-none text-gray-300 focus:outline-none focus:border-gray-600 transition-colors"
                  placeholder="https://example.com/image.jpg"
                  required
                />
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-sm font-light text-gray-400 mb-2">
                Description
              </label>
              <textarea
                value={image.description}
                onChange={(e) => setImage(prev => ({ ...prev, description: e.target.value }))}
                rows={3}
                className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700/50 rounded-none text-gray-300 focus:outline-none focus:border-gray-600 transition-colors resize-none"
                placeholder="Describe the image, event, or moment captured..."
              />
            </div>

            <div className="mt-6">
              <label className="block text-sm font-light text-gray-400 mb-2">
                Tags
              </label>
              <input
                type="text"
                value={image.tags}
                onChange={(e) => setImage(prev => ({ ...prev, tags: e.target.value }))}
                className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700/50 rounded-none text-gray-300 focus:outline-none focus:border-gray-600 transition-colors"
                placeholder="live,concert,band,venue (comma separated)"
              />
              <p className="text-xs text-gray-600 mt-1">Separate tags with commas</p>
            </div>

            <div className="mt-6">
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={image.featured}
                  onChange={(e) => setImage(prev => ({ ...prev, featured: e.target.checked }))}
                  className="w-4 h-4 text-gray-600 bg-gray-800/50 border-gray-700/50 rounded-none focus:outline-none focus:border-gray-600 transition-colors"
                />
                <span className="text-sm font-light text-gray-400">Featured Image</span>
              </label>
              <p className="text-xs text-gray-600 mt-1">Featured images will be highlighted in the gallery</p>
            </div>
          </div>

          {/* Image Preview */}
          {image.imageUrl && (
            <div className="bg-gray-900/30 border border-gray-800/50 p-6 rounded-none">
              <label className="block text-sm font-light text-gray-400 mb-4">
                Image Preview
              </label>
              <div className="aspect-video bg-gray-800/50 rounded-none flex items-center justify-center overflow-hidden">
                {image.imageUrl ? (
                  <img 
                    src={image.imageUrl} 
                    alt={image.title}
                    className="max-w-full max-h-full object-contain"
                    onError={(e) => {
                      e.currentTarget.src = ''
                      e.currentTarget.style.display = 'none'
                    }}
                  />
                ) : (
                  <ImageIcon className="w-12 h-12 text-gray-600" />
                )}
              </div>
            </div>
          )}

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
              <span>{isLoading ? 'Saving...' : 'Save Image'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}