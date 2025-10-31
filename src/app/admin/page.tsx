'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Menu, X, Home, Calendar, Music, Image, MessageSquare, Users, Settings, LogOut, Plus, Edit, Trash2, Eye } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'

interface Event {
  id: string
  title: string
  description: string
  date: string
  location: string
  venue: string
  price: string
  status: string
  bands: { id: string; name: string }[]
}

interface MusicTrack {
  id: string
  title: string
  artist: string
  album: string
  genre: string
  duration: string
  description: string
  plays: number
  likes: number
}

interface GalleryImage {
  id: string
  title: string
  description: string
  imageUrl: string
  tags: string
  featured: boolean
  createdAt: string
}

interface ForumPost {
  id: string
  title: string
  content: string
  views: number
  isPinned: boolean
  isLocked: boolean
  createdAt: string
  author: {
    id: string
    username: string
    name: string
  }
}

export default function AdminDashboard() {
  const { user, isLoading: authLoading, logout } = useAuth()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('dashboard')
  const [events, setEvents] = useState<Event[]>([])
  const [musicTracks, setMusicTracks] = useState<MusicTrack[]>([])
  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>([])
  const [forumPosts, setForumPosts] = useState<ForumPost[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/admin/login')
    }
  }, [authLoading, user, router])

  useEffect(() => {
    fetchAllData()
  }, [])

  const fetchAllData = async () => {
    try {
      const [eventsRes, musicRes, galleryRes, forumRes] = await Promise.all([
        fetch('/api/events'),
        fetch('/api/music'),
        fetch('/api/gallery'),
        fetch('/api/forum')
      ])

      const [eventsData, musicData, galleryData, forumData] = await Promise.all([
        eventsRes.json(),
        musicRes.json(),
        galleryRes.json(),
        forumRes.json()
      ])

      setEvents(eventsData || [])
      setMusicTracks(musicData || [])
      setGalleryImages(galleryData || [])
      setForumPosts(forumData || [])
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setIsLoading(false)
    }
  }

  // Show loading while checking auth
  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-950 text-gray-400 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b border-gray-600 mx-auto mb-4"></div>
          <p className="text-sm font-light">Checking authentication...</p>
        </div>
      </div>
    )
  }

  // Show nothing if not authenticated (will redirect)
  if (!user) {
    return null
  }

  const navigation = [
    { name: 'Dashboard', icon: Home, href: '#dashboard' },
    { name: 'Events', icon: Calendar, href: '#events' },
    { name: 'Music', icon: Music, href: '#music' },
    { name: 'Gallery', icon: Image, href: '#gallery' },
    { name: 'Forum', icon: MessageSquare, href: '#forum' },
    { name: 'Users', icon: Users, href: '#users' },
    { name: 'Settings', icon: Settings, href: '#settings' }
  ]

  const handleDeleteEvent = async (eventId: string) => {
    if (!confirm('Are you sure you want to delete this event?')) return

    try {
      const response = await fetch(`/api/events/${eventId}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        setEvents(events.filter(event => event.id !== eventId))
      }
    } catch (error) {
      console.error('Error deleting event:', error)
    }
  }

  const handleDeleteMusic = async (trackId: string) => {
    if (!confirm('Are you sure you want to delete this track?')) return

    try {
      const response = await fetch(`/api/music/${trackId}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        setMusicTracks(musicTracks.filter(track => track.id !== trackId))
      }
    } catch (error) {
      console.error('Error deleting track:', error)
    }
  }

  const handleDeleteGallery = async (imageId: string) => {
    if (!confirm('Are you sure you want to delete this image?')) return

    try {
      const response = await fetch(`/api/gallery/${imageId}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        setGalleryImages(galleryImages.filter(image => image.id !== imageId))
      }
    } catch (error) {
      console.error('Error deleting image:', error)
    }
  }

  const handleDeleteForum = async (postId: string) => {
    if (!confirm('Are you sure you want to delete this post?')) return

    try {
      const response = await fetch(`/api/forum/${postId}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        setForumPosts(forumPosts.filter(post => post.id !== postId))
      }
    } catch (error) {
      console.error('Error deleting post:', error)
    }
  }

  const renderDashboard = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-thin text-gray-300 mb-6">Dashboard</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gray-900/30 border border-gray-800/50 p-6 rounded-none">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-light">Total Events</p>
              <p className="text-2xl font-thin text-gray-300">{events.length}</p>
            </div>
            <Calendar className="w-8 h-8 text-gray-600" />
          </div>
        </div>
        
        <div className="bg-gray-900/30 border border-gray-800/50 p-6 rounded-none">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-light">Music Tracks</p>
              <p className="text-2xl font-thin text-gray-300">{musicTracks.length}</p>
            </div>
            <Music className="w-8 h-8 text-gray-600" />
          </div>
        </div>
        
        <div className="bg-gray-900/30 border border-gray-800/50 p-6 rounded-none">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-light">Gallery Images</p>
              <p className="text-2xl font-thin text-gray-300">{galleryImages.length}</p>
            </div>
            <Image className="w-8 h-8 text-gray-600" alt="Gallery placeholder" />
          </div>
        </div>
        
        <div className="bg-gray-900/30 border border-gray-800/50 p-6 rounded-none">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-light">Forum Posts</p>
              <p className="text-2xl font-thin text-gray-300">{forumPosts.length}</p>
            </div>
            <MessageSquare className="w-8 h-8 text-gray-600" />
          </div>
        </div>
      </div>

      <div className="bg-gray-900/30 border border-gray-800/50 p-6 rounded-none">
        <h3 className="text-lg font-light text-gray-300 mb-4">Recent Activity</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between py-2 border-b border-gray-800/50">
            <span className="text-sm text-gray-400">New event added</span>
            <span className="text-xs text-gray-600">2 hours ago</span>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-gray-800/50">
            <span className="text-sm text-gray-400">New music track uploaded</span>
            <span className="text-xs text-gray-600">5 hours ago</span>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="text-sm text-gray-400">Gallery image added</span>
            <span className="text-xs text-gray-600">1 day ago</span>
          </div>
        </div>
      </div>
    </div>
  )

  const renderEvents = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-thin text-gray-300">Events Management</h2>
        <button 
          onClick={() => router.push('/admin/events/new')}
          className="flex items-center space-x-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-none transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span className="text-sm">Add Event</span>
        </button>
      </div>
      
      <div className="bg-gray-900/30 border border-gray-800/50 rounded-none overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-800/50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-light text-gray-400 uppercase tracking-wider">Title</th>
                <th className="px-6 py-3 text-left text-xs font-light text-gray-400 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-light text-gray-400 uppercase tracking-wider">Location</th>
                <th className="px-6 py-3 text-left text-xs font-light text-gray-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-light text-gray-400 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/50">
              {events.map((event) => (
                <tr key={event.id} className="hover:bg-gray-800/20 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{event.title}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">{new Date(event.date).toLocaleDateString()}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">{event.location}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 text-xs font-light rounded-none bg-gray-800/50 text-gray-400">
                      {event.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className="flex items-center space-x-2">
                      <button className="text-gray-500 hover:text-gray-300 transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="text-gray-500 hover:text-gray-300 transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDeleteEvent(event.id)}
                        className="text-gray-500 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )

  const renderMusic = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-thin text-gray-300">Music Management</h2>
        <button 
          onClick={() => router.push('/admin/music/new')}
          className="flex items-center space-x-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-none transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span className="text-sm">Add Track</span>
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {musicTracks.map((track) => (
          <div key={track.id} className="bg-gray-900/30 border border-gray-800/50 p-6 rounded-none">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-light text-gray-300">{track.title}</h3>
              <div className="flex items-center space-x-2">
                <button className="text-gray-500 hover:text-gray-300 transition-colors">
                  <Edit className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => handleDeleteMusic(track.id)}
                  className="text-gray-500 hover:text-red-500 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            <p className="text-sm text-gray-400 mb-2">{track.artist}</p>
            <p className="text-xs text-gray-500 mb-4">{track.album}</p>
            <div className="flex items-center justify-between text-xs text-gray-600">
              <span>{track.genre}</span>
              <span>{track.duration}</span>
            </div>
            <div className="flex items-center justify-between text-xs text-gray-600 mt-2">
              <span>{track.plays} plays</span>
              <span>{track.likes} likes</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  const renderGallery = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-thin text-gray-300">Gallery Management</h2>
        <button 
          onClick={() => router.push('/admin/gallery/new')}
          className="flex items-center space-x-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-none transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span className="text-sm">Add Image</span>
        </button>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {galleryImages.map((image) => (
          <div key={image.id} className="bg-gray-900/30 border border-gray-800/50 rounded-none overflow-hidden group">
            <div className="aspect-square bg-gray-800/50 flex items-center justify-center">
              <Image className="w-8 h-8 text-gray-600" alt="Gallery placeholder" />
            </div>
            <div className="p-4">
              <h3 className="text-sm font-light text-gray-300 mb-1 truncate">{image.title}</h3>
              <p className="text-xs text-gray-500 mb-3 truncate">{image.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-600">
                  {image.featured ? 'Featured' : 'Regular'}
                </span>
                <div className="flex items-center space-x-2">
                  <button className="text-gray-500 hover:text-gray-300 transition-colors">
                    <Edit className="w-3 h-3" />
                  </button>
                  <button 
                    onClick={() => handleDeleteGallery(image.id)}
                    className="text-gray-500 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  const renderForum = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-thin text-gray-300">Forum Management</h2>
        <button className="flex items-center space-x-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-none transition-colors">
          <Plus className="w-4 h-4" />
          <span className="text-sm">Add Post</span>
        </button>
      </div>
      
      <div className="bg-gray-900/30 border border-gray-800/50 rounded-none overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-800/50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-light text-gray-400 uppercase tracking-wider">Title</th>
                <th className="px-6 py-3 text-left text-xs font-light text-gray-400 uppercase tracking-wider">Author</th>
                <th className="px-6 py-3 text-left text-xs font-light text-gray-400 uppercase tracking-wider">Views</th>
                <th className="px-6 py-3 text-left text-xs font-light text-gray-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-light text-gray-400 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/50">
              {forumPosts.map((post) => (
                <tr key={post.id} className="hover:bg-gray-800/20 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{post.title}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">{post.author.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">{post.views}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      {post.isPinned && <span className="px-2 py-1 text-xs font-light rounded-none bg-gray-800/50 text-gray-400">Pinned</span>}
                      {post.isLocked && <span className="px-2 py-1 text-xs font-light rounded-none bg-gray-800/50 text-gray-400">Locked</span>}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className="flex items-center space-x-2">
                      <button className="text-gray-500 hover:text-gray-300 transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="text-gray-500 hover:text-gray-300 transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDeleteForum(post.id)}
                        className="text-gray-500 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return renderDashboard()
      case 'events':
        return renderEvents()
      case 'music':
        return renderMusic()
      case 'gallery':
        return renderGallery()
      case 'forum':
        return renderForum()
      default:
        return renderDashboard()
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-950 text-gray-400 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b border-gray-600 mx-auto mb-4"></div>
          <p className="text-sm font-light">Loading admin dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-950 text-gray-400">
      {/* Header */}
      <header className="bg-gray-950/80 backdrop-blur-md border-b border-gray-800/50">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-light tracking-widest text-gray-300">BLACK MARCH ADMIN</h1>
              <span className="ml-4 text-xs text-gray-600 font-light">
                Welcome, {user?.name || user?.username}
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <button className="text-gray-500 hover:text-gray-300 transition-colors">
                <Settings className="w-5 h-5" />
              </button>
              <button 
                onClick={logout}
                className="text-gray-500 hover:text-gray-300 transition-colors"
              >
                <LogOut className="w-5 h-5" />
              </button>
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-500 hover:text-gray-300 transition-colors"
              >
                {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`${isMenuOpen ? 'block' : 'hidden'} md:block w-64 bg-gray-900/50 min-h-screen border-r border-gray-800/50`}>
          <nav className="mt-8 px-4">
            <ul className="space-y-2">
              {navigation.map((item) => (
                <li key={item.name}>
                  <button
                    onClick={() => {
                      setActiveSection(item.name.toLowerCase())
                      setIsMenuOpen(false)
                    }}
                    className={`w-full flex items-center space-x-3 px-4 py-3 text-sm font-light rounded-none transition-colors ${
                      activeSection === item.name.toLowerCase()
                        ? 'bg-gray-800/50 text-gray-300'
                        : 'text-gray-500 hover:text-gray-300 hover:bg-gray-800/30'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span>{item.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  )
}