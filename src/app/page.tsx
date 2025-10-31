'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Music, Calendar, Users, Image, MessageSquare, Home, Skull, Guitar, Volume2, Camera } from 'lucide-react'

interface GalleryImage {
  id: string
  title: string
  description: string
  imageUrl: string
  thumbnailUrl: string
  tags: string
  featured: boolean
  createdAt: string
  uploader: {
    id: string
    username: string
    name: string
  }
}

export default function BlackMarchHome() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [scrollY, setScrollY] = useState(0)
  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>([])
  const [communityStats, setCommunityStats] = useState({
    memberCount: 666,
    eventCount: 0,
    trackCount: 0,
    forumPostCount: 0,
    galleryCount: 0
  })

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    // Fetch gallery images from API
    fetch('/api/gallery')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setGalleryImages(data.slice(0, 12)) // Show first 12 images
        }
      })
      .catch(err => console.error('Failed to fetch gallery images:', err))

    // Fetch community stats from API
    fetch('/api/stats')
      .then(res => res.json())
      .then(data => {
        if (data) {
          setCommunityStats({
            memberCount: data.memberCount || 666,
            eventCount: data.eventCount || 0,
            trackCount: data.trackCount || 0,
            forumPostCount: data.forumPostCount || 0,
            galleryCount: data.galleryCount || 0
          })
        }
      })
      .catch(err => console.error('Failed to fetch community stats:', err))
  }, [])

  const navigation = [
    { name: 'Beranda', icon: Home, href: '#home' },
    { name: 'Tentang', icon: Skull, href: '#about' },
    { name: 'Event', icon: Calendar, href: '#events' },
    { name: 'Musik', icon: Guitar, href: '#music' },
    { name: 'Forum', icon: MessageSquare, href: '#forum' },
    { name: 'Galeri', icon: Image, href: '#gallery' },
    { name: 'Anggota', icon: Users, href: '#members' }
  ]

  const events = [
    {
      id: 1,
      title: "Black Metal Massacre",
      date: "15 Maret 2024",
      location: "Jakarta Underground Hall",
      bands: ["Grave Desecrator", "Satanic Ritual", "Necrophiliac"]
    },
    {
      id: 2,
      title: "Dark Symphony of Death",
      date: "22 Maret 2024", 
      location: "Bandung Metal Cave",
      bands: ["Funeral Mist", "Marduk", "Dark Funeral"]
    },
    {
      id: 3,
      title: "Underground Black Fest",
      date: "5 April 2024",
      location: "Surabaya Death Arena",
      bands: ["Mayhem", "Emperor", "Immortal"]
    }
  ]

  const musicShowcase = [
    { id: 1, title: "Funeral March", artist: "Grave Desecrator", album: "Ritual of Death" },
    { id: 2, title: "Satanic Hymn", artist: "Necrophiliac", album: "Church of Hell" },
    { id: 3, title: "Black Winter", artist: "Frozen Soul", album: "Eternal Frost" },
    { id: 4, title: "Death's Whisper", artist: "Satanic Ritual", album: "Unholy Trinity" }
  ]

  const forumPosts = [
    { id: 1, title: "New Black Metal Bands 2024", author: "DeathMetal666", replies: 42, views: 1200 },
    { id: 2, title: "Best Guitar Effects for Black Metal", author: "GrimLord", replies: 28, views: 890 },
    { id: 3, title: "Underground Scene in Jakarta", author: "BlackSoul", replies: 35, views: 650 }
  ]

  return (
    <div className="min-h-screen bg-gray-950 text-gray-400 overflow-x-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 opacity-95"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(
            90deg,
            transparent,
            transparent 50px,
            rgba(31, 41, 55, 0.03) 50px,
            rgba(31, 41, 55, 0.03) 100px
          )`,
          transform: `translateY(${scrollY * 0.2}px)`
        }}></div>
        {/* Subtle noise overlay */}
        <div className="absolute inset-0 opacity-20 mix-blend-multiply">
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900/20 via-transparent to-gray-800/20"></div>
        </div>
      </div>

      {/* Navigation Header */}
      <header className="fixed top-0 w-full z-50 bg-gray-950/80 backdrop-blur-md border-b border-gray-800/50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <Skull className="w-6 h-6 text-gray-500" />
              <span className="text-xl font-light tracking-widest text-gray-300">
                BLACK MARCH
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="flex items-center space-x-2 text-gray-500 hover:text-gray-300 transition-colors duration-500 group"
                >
                  <item.icon className="w-3 h-3 opacity-60 group-hover:opacity-100" />
                  <span className="text-xs font-light uppercase tracking-widest">{item.name}</span>
                </a>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-gray-500 hover:text-gray-300 transition-colors"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-gray-950/95 backdrop-blur-md border-t border-gray-800/50">
            <div className="px-4 py-2 space-y-2">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="flex items-center space-x-2 text-gray-500 hover:text-gray-300 transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <item.icon className="w-4 h-4" />
                  <span className="text-sm font-light uppercase tracking-widest">{item.name}</span>
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center pt-16">
        <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
          <div className="mb-12">
            <h1 className="text-5xl md:text-7xl font-thin mb-6 tracking-widest">
              <span className="text-gray-200">
                BLACK MARCH
              </span>
            </h1>
            <div className="text-lg md:text-xl text-gray-500 mb-8 tracking-widest font-light">
              komunitas · black metal · indonesia
            </div>
            <div className="w-16 h-px bg-gray-700 mx-auto mb-12"></div>
          </div>
          
          <p className="text-base md:text-lg text-gray-500 mb-16 max-w-2xl mx-auto leading-relaxed font-light">
            Sebuah ruang bagi mereka yang menemukan keindahan dalam kegelapan. 
            Di mana suara-suara yang dilupakan berkumpul dalam kesunyian.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="px-8 py-3 bg-gray-800 hover:bg-gray-700 text-gray-300 font-light rounded-none transition-all duration-700 transform hover:translate-y-1 uppercase tracking-widest text-sm">
              bergabung
            </button>
            <button className="px-8 py-3 border border-gray-700 hover:bg-gray-800/50 text-gray-400 font-light rounded-none transition-all duration-700 uppercase tracking-widest text-sm">
              dengarkan
            </button>
          </div>
        </div>
        
        {/* Animated Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 text-gray-800/30 animate-pulse">
            <Skull className="w-12 h-12" />
          </div>
          <div className="absolute bottom-20 right-10 text-gray-800/20 animate-pulse delay-1000">
            <Guitar className="w-16 h-16" />
          </div>
          <div className="absolute top-40 right-20 text-gray-800/25 animate-pulse delay-500">
            <Music className="w-10 h-10" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative py-24 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-thin mb-6">
              <span className="text-gray-300">
                tentang
              </span>
            </h2>
            <div className="w-12 h-px bg-gray-700 mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <Skull className="w-8 h-8 text-gray-600 mb-6 mx-auto" />
              <h3 className="text-lg font-light mb-4 uppercase tracking-widest text-gray-300">kegelapan</h3>
              <p className="text-gray-500 text-sm leading-relaxed font-light">
                Mendalami ketenangan dalam suara-suara yang hilang, menemukan makna dalam kehampaan.
              </p>
            </div>
            
            <div className="text-center">
              <Users className="w-8 h-8 text-gray-600 mb-6 mx-auto" />
              <h3 className="text-lg font-light mb-4 uppercase tracking-widest text-gray-300">kesunyian</h3>
              <p className="text-gray-500 text-sm leading-relaxed font-light">
                Ruang bagi jiwa-jiwa sepi yang berkumpul dalam keheningan yang menghanyutkan.
              </p>
            </div>
            
            <div className="text-center">
              <Volume2 className="w-8 h-8 text-gray-600 mb-6 mx-auto" />
              <h3 className="text-lg font-light mb-4 uppercase tracking-widest text-gray-300">dilupakan</h3>
              <p className="text-gray-500 text-sm leading-relaxed font-light">
                Mendukung suara-suara yang tenggelam dalam arus mainstream yang ramai.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section id="events" className="relative py-24 px-4 bg-gray-900/20">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-thin mb-6">
              <span className="text-gray-300">
                pertunjukan
              </span>
            </h2>
            <div className="w-12 h-px bg-gray-700 mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event) => (
              <div key={event.id} className="bg-gray-900/30 border border-gray-800/50 p-8 rounded-none hover:border-gray-700/50 transition-all duration-700">
                <div className="flex items-center justify-between mb-6">
                  <Calendar className="w-4 h-4 text-gray-600" />
                  <span className="text-xs text-gray-500 font-light">{event.date}</span>
                </div>
                <h3 className="text-lg font-light mb-3 text-gray-300">{event.title}</h3>
                <p className="text-gray-500 text-sm mb-6 font-light">{event.location}</p>
                <div className="border-t border-gray-800/50 pt-6">
                  <p className="text-xs text-gray-600 mb-3 font-light">lineup:</p>
                  <div className="flex flex-wrap gap-2">
                    {event.bands.map((band, index) => (
                      <span key={index} className="px-2 py-1 bg-gray-800/50 text-gray-400 text-xs rounded-none">
                        {band}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Music Showcase Section */}
      <section id="music" className="relative py-24 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-thin mb-6">
              <span className="text-gray-300">
                musik
              </span>
            </h2>
            <div className="w-12 h-px bg-gray-700 mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {musicShowcase.map((track) => (
              <div key={track.id} className="bg-gray-900/30 border border-gray-800/50 p-8 rounded-none hover:border-gray-700/50 transition-all duration-700 group">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-6">
                    <div className="w-12 h-12 bg-gray-800/50 rounded-none flex items-center justify-center group-hover:bg-gray-700/50 transition-colors">
                      <Music className="w-5 h-5 text-gray-600" />
                    </div>
                    <div>
                      <h3 className="font-light text-gray-300">{track.title}</h3>
                      <p className="text-gray-500 text-sm font-light">{track.artist}</p>
                      <p className="text-xs text-gray-600 font-light">{track.album}</p>
                    </div>
                  </div>
                  <button className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-400 rounded-none transition-colors text-sm font-light">
                    putar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Forum Section */}
      <section id="forum" className="relative py-24 px-4 bg-gray-900/20">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-thin mb-6">
              <span className="text-gray-300">
                diskusi
              </span>
            </h2>
            <div className="w-12 h-px bg-gray-700 mx-auto"></div>
          </div>
          
          <div className="bg-gray-900/30 border border-gray-800/50 rounded-none p-8">
            {forumPosts.map((post) => (
              <div key={post.id} className="border-b border-gray-800/50 py-6 last:border-b-0 hover:bg-gray-800/20 transition-colors px-6 -mx-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-light text-gray-300 mb-2 hover:text-gray-200 transition-colors cursor-pointer">
                      {post.title}
                    </h3>
                    <div className="flex items-center space-x-6 text-xs text-gray-500 font-light">
                      <span>oleh {post.author}</span>
                      <span>•</span>
                      <span>{post.replies} balasan</span>
                      <span>•</span>
                      <span>{post.views} views</span>
                    </div>
                  </div>
                  <MessageSquare className="w-4 h-4 text-gray-600" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="relative py-24 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-thin mb-6">
              <span className="text-gray-300">
                galeri
              </span>
            </h2>
            <div className="w-12 h-px bg-gray-700 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {galleryImages.length > 0 ? (
              galleryImages.map((image) => (
                <div key={image.id} className="aspect-square bg-gray-900/30 border border-gray-800/50 rounded-none hover:border-gray-700/50 transition-all duration-700 overflow-hidden group cursor-pointer">
                  <div className="relative w-full h-full">
                    {/* Image placeholder with gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-800/30 to-gray-900/80"></div>
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                      <Camera className="w-6 h-6 text-gray-600 mb-2" />
                      <h3 className="text-xs font-light text-gray-400 mb-1 line-clamp-2">{image.title}</h3>
                      <p className="text-xs text-gray-600 line-clamp-2 font-light">{image.description}</p>
                      <div className="mt-2 flex flex-wrap gap-1 justify-center">
                        {image.tags.split(',').slice(0, 2).map((tag, index) => (
                          <span key={index} className="px-1 py-0.5 bg-gray-800/50 text-gray-500 text-xs rounded-none">
                            {tag.trim()}
                          </span>
                        ))}
                      </div>
                    </div>
                    {/* Hover effect overlay */}
                    <div className="absolute inset-0 bg-gray-700/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                  </div>
                </div>
              ))
            ) : (
              // Fallback placeholder images
              [1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
                <div key={item} className="aspect-square bg-gray-900/30 border border-gray-800/50 rounded-none hover:border-gray-700/50 transition-all duration-700 flex items-center justify-center">
                  <Image className="w-6 h-6 text-gray-600" alt="Gallery placeholder" />
                </div>
              ))
            )}
          </div>
          
          {galleryImages.length > 0 && (
            <div className="text-center mt-12">
              <button className="px-6 py-3 border border-gray-700 hover:bg-gray-800/50 text-gray-400 font-light rounded-none transition-all duration-700 uppercase tracking-widest text-sm">
                lihat semua
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Members Section */}
      <section id="members" className="relative py-24 px-4 bg-gray-900/20">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-thin mb-6">
              <span className="text-gray-300">
                anggota
              </span>
            </h2>
            <div className="w-12 h-px bg-gray-700 mx-auto"></div>
          </div>
          
          <div className="text-center">
            <div className="text-5xl font-thin text-gray-400 mb-6">{communityStats.memberCount}</div>
            <p className="text-lg text-gray-500 mb-12 font-light">jiwa sepi</p>
            
            {/* Additional stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 max-w-2xl mx-auto">
              <div className="bg-gray-900/30 border border-gray-800/50 p-6 rounded-none">
                <div className="text-xl font-light text-gray-400">{communityStats.eventCount}</div>
                <div className="text-xs text-gray-600 font-light">pertunjukan</div>
              </div>
              <div className="bg-gray-900/30 border border-gray-800/50 p-6 rounded-none">
                <div className="text-xl font-light text-gray-400">{communityStats.trackCount}</div>
                <div className="text-xs text-gray-600 font-light">musik</div>
              </div>
              <div className="bg-gray-900/30 border border-gray-800/50 p-6 rounded-none">
                <div className="text-xl font-light text-gray-400">{communityStats.forumPostCount}</div>
                <div className="text-xs text-gray-600 font-light">diskusi</div>
              </div>
              <div className="bg-gray-900/30 border border-gray-800/50 p-6 rounded-none">
                <div className="text-xl font-light text-gray-400">{communityStats.galleryCount}</div>
                <div className="text-xs text-gray-600 font-light">kenangan</div>
              </div>
            </div>
            
            <button className="px-8 py-3 bg-gray-800 hover:bg-gray-700 text-gray-300 font-light rounded-none transition-all duration-700 transform hover:translate-y-1 uppercase tracking-widest text-sm">
              bergabung dalam kesunyian
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-16 px-4 border-t border-gray-800/50">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <Skull className="w-5 h-5 text-gray-600" />
                <span className="text-lg font-light tracking-widest text-gray-400">BLACK MARCH</span>
              </div>
              <p className="text-gray-600 text-xs font-light leading-relaxed">
                komunitas · black metal · indonesia
              </p>
            </div>
            
            <div>
              <h3 className="font-light mb-6 uppercase tracking-widest text-xs text-gray-400">navigasi</h3>
              <ul className="space-y-3 text-gray-600 text-xs font-light">
                <li><a href="#home" className="hover:text-gray-400 transition-colors">beranda</a></li>
                <li><a href="#events" className="hover:text-gray-400 transition-colors">pertunjukan</a></li>
                <li><a href="#music" className="hover:text-gray-400 transition-colors">musik</a></li>
                <li><a href="#forum" className="hover:text-gray-400 transition-colors">diskusi</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-light mb-6 uppercase tracking-widest text-xs text-gray-400">komunitas</h3>
              <ul className="space-y-3 text-gray-600 text-xs font-light">
                <li><a href="#" className="hover:text-gray-400 transition-colors">cara bergabung</a></li>
                <li><a href="#" className="hover:text-gray-400 transition-colors">aturan</a></li>
                <li><a href="#" className="hover:text-gray-400 transition-colors">kontak</a></li>
                <li><a href="#" className="hover:text-gray-400 transition-colors">bantuan</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-light mb-6 uppercase tracking-widest text-xs text-gray-400">terhubung</h3>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-600 hover:text-gray-400 transition-colors">
                  <Music className="w-4 h-4" />
                </a>
                <a href="#" className="text-gray-600 hover:text-gray-400 transition-colors">
                  <MessageSquare className="w-4 h-4" />
                </a>
                <a href="#" className="text-gray-600 hover:text-gray-400 transition-colors">
                  <Image className="w-4 h-4" alt="Social media" />
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
            <p>&copy; 2024 Black March Community. All rights reserved. Stay Metal.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}