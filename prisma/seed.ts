import { db } from '@/lib/db'

async function seed() {
  console.log('🌑 Seeding Black March Community Database...')

  try {
    // Create forum categories
    const categories = await Promise.all([
      db.forumCategory.upsert({
        where: { name: 'General Discussion' },
        update: {},
        create: {
          name: 'General Discussion',
          description: 'Diskusi umum tentang black metal dan komunitas',
          color: '#dc2626',
          order: 1
        }
      }),
      db.forumCategory.upsert({
        where: { name: 'Music & Bands' },
        update: {},
        create: {
          name: 'Music & Bands',
          description: 'Diskusi tentang musik, band, dan album',
          color: '#991b1b',
          order: 2
        }
      }),
      db.forumCategory.upsert({
        where: { name: 'Events & Gigs' },
        update: {},
        create: {
          name: 'Events & Gigs',
          description: 'Info tentang event, gig, dan festival',
          color: '#7f1d1d',
          order: 3
        }
      })
    ])

    console.log('✅ Forum categories created')

    // Create sample users
    const users = await Promise.all([
      db.user.upsert({
        where: { email: 'deathmetal666@blackmarch.com' },
        update: {},
        create: {
          email: 'deathmetal666@blackmarch.com',
          username: 'DeathMetal666',
          name: 'Death Metal Fan',
          bio: 'True black metal warrior since 1990',
          role: 'admin'
        }
      }),
      db.user.upsert({
        where: { email: 'grimlord@blackmarch.com' },
        update: {},
        create: {
          email: 'grimlord@blackmarch.com',
          username: 'GrimLord',
          name: 'Grim Lord',
          bio: 'Underground metal enthusiast',
          role: 'moderator'
        }
      }),
      db.user.upsert({
        where: { email: 'blacksoul@blackmarch.com' },
        update: {},
        create: {
          email: 'blacksoul@blackmarch.com',
          username: 'BlackSoul',
          name: 'Black Soul',
          bio: 'Lost in the darkness of black metal',
          role: 'member'
        }
      })
    ])

    console.log('✅ Sample users created')

    // Create sample events
    const events = await Promise.all([
      db.event.create({
        data: {
          title: 'Black Metal Massacre',
          description: 'The most brutal black metal night in Jakarta',
          date: new Date('2024-03-15'),
          location: 'Jakarta Underground Hall',
          venue: 'The Abyss Club',
          price: 'Rp 150.000',
          status: 'upcoming',
          organizerId: users[0].id,
          bands: {
            create: [
              { name: 'Grave Desecrator', bandId: 'grave-desecrator' },
              { name: 'Satanic Ritual', bandId: 'satanic-ritual' },
              { name: 'Necrophiliac', bandId: 'necrophiliac' }
            ]
          }
        }
      }),
      db.event.create({
        data: {
          title: 'Dark Symphony of Death',
          description: 'A night of pure black metal darkness',
          date: new Date('2024-03-22'),
          location: 'Bandung Metal Cave',
          venue: 'Death Chamber',
          price: 'Rp 120.000',
          status: 'upcoming',
          organizerId: users[1].id,
          bands: {
            create: [
              { name: 'Funeral Mist', bandId: 'funeral-mist' },
              { name: 'Marduk', bandId: 'marduk' },
              { name: 'Dark Funeral', bandId: 'dark-funeral' }
            ]
          }
        }
      }),
      db.event.create({
        data: {
          title: 'Underground Black Fest',
          description: 'Annual black metal festival',
          date: new Date('2024-04-05'),
          location: 'Surabaya Death Arena',
          venue: 'Hell Stadium',
          price: 'Rp 200.000',
          status: 'upcoming',
          organizerId: users[0].id,
          bands: {
            create: [
              { name: 'Mayhem', bandId: 'mayhem' },
              { name: 'Emperor', bandId: 'emperor' },
              { name: 'Immortal', bandId: 'immortal' }
            ]
          }
        }
      })
    ])

    console.log('✅ Sample events created')

    // Create sample music tracks
    const tracks = await Promise.all([
      db.musicTrack.create({
        data: {
          title: 'Funeral March',
          artist: 'Grave Desecrator',
          album: 'Ritual of Death',
          genre: 'black metal',
          duration: '4:32',
          description: 'A haunting journey through the depths of despair',
          uploadedBy: users[0].id
        }
      }),
      db.musicTrack.create({
        data: {
          title: 'Satanic Hymn',
          artist: 'Necrophiliac',
          album: 'Church of Hell',
          genre: 'black metal',
          duration: '5:15',
          description: 'Blasphemous chants from the underworld',
          uploadedBy: users[1].id
        }
      }),
      db.musicTrack.create({
        data: {
          title: 'Black Winter',
          artist: 'Frozen Soul',
          album: 'Eternal Frost',
          genre: 'black metal',
          duration: '6:20',
          description: 'The cold embrace of eternal darkness',
          uploadedBy: users[2].id
        }
      }),
      db.musicTrack.create({
        data: {
          title: 'Death\'s Whisper',
          artist: 'Satanic Ritual',
          album: 'Unholy Trinity',
          genre: 'black metal',
          duration: '3:45',
          description: 'Whispers from beyond the grave',
          uploadedBy: users[0].id
        }
      })
    ])

    console.log('✅ Sample music tracks created')

    // Create sample forum posts
    const posts = await Promise.all([
      db.forumPost.create({
        data: {
          title: 'New Black Metal Bands 2024',
          content: 'What are your favorite new black metal bands this year? I\'ve been really into the new wave of Indonesian black metal scene. Share your discoveries!',
          authorId: users[0].id,
          categoryId: categories[0].id,
          views: 1200
        }
      }),
      db.forumPost.create({
        data: {
          title: 'Best Guitar Effects for Black Metal',
          content: 'Looking for recommendations on guitar effects pedals for that authentic black metal tone. Currently using Boss MT-2 but want something more raw and grim. Any suggestions?',
          authorId: users[1].id,
          categoryId: categories[1].id,
          views: 890
        }
      }),
      db.forumPost.create({
        data: {
          title: 'Underground Scene in Jakarta',
          content: 'The Jakarta underground scene is really growing! Been to some amazing gigs lately. What\'s your favorite venue in the city?',
          authorId: users[2].id,
          categoryId: categories[2].id,
          views: 650
        }
      })
    ])

    console.log('✅ Sample forum posts created')

    // Create sample gallery images
    const galleryImages = await Promise.all([
      db.galleryImage.create({
        data: {
          title: 'Black Metal Massacre 2024',
          description: 'Live from Jakarta Underground Hall',
          imageUrl: '/images/gallery/black-metal-massacre.jpg',
          thumbnailUrl: '/images/gallery/black-metal-massacre-thumb.jpg',
          tags: 'live,concert,jakarta,black metal',
          featured: true,
          uploadedBy: users[0].id
        }
      }),
      db.galleryImage.create({
        data: {
          title: 'Grim Lord Performance',
          description: 'Solo performance at Bandung Metal Cave',
          imageUrl: '/images/gallery/grim-lord-live.jpg',
          thumbnailUrl: '/images/gallery/grim-lord-live-thumb.jpg',
          tags: 'live,performance,bandung',
          uploadedBy: users[1].id
        }
      }),
      db.galleryImage.create({
        data: {
          title: 'Community Gathering',
          description: 'Black March community meetup',
          imageUrl: '/images/gallery/community-meetup.jpg',
          thumbnailUrl: '/images/gallery/community-meetup-thumb.jpg',
          tags: 'community,meetup,gathering',
          uploadedBy: users[2].id
        }
      })
    ])

    console.log('✅ Sample gallery images created')

    // Create community stats
    await db.communityStats.upsert({
      where: { id: 'community-stats' },
      update: {
        memberCount: users.length,
        eventCount: events.length,
        trackCount: tracks.length,
        forumPostCount: posts.length,
        galleryCount: galleryImages.length,
        lastUpdated: new Date()
      },
      create: {
        id: 'community-stats',
        memberCount: users.length,
        eventCount: events.length,
        trackCount: tracks.length,
        forumPostCount: posts.length,
        galleryCount: galleryImages.length
      }
    })

    console.log('✅ Community stats updated')
    console.log('🤘 Black March Community Database seeded successfully!')
    
  } catch (error) {
    console.error('❌ Error seeding database:', error)
    throw error
  }
}

seed()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })