import { db } from '@/lib/db'

async function addGalleryData() {
  console.log('🖼️ Adding more gallery data to Black March Community...')

  try {
    // Get existing users to assign as uploaders
    const users = await db.user.findMany()
    if (users.length === 0) {
      console.log('❌ No users found. Please run the main seed script first.')
      return
    }

    const adminUser = users.find(u => u.role === 'admin') || users[0]
    const moderatorUser = users.find(u => u.role === 'moderator') || users[1]
    const memberUser = users.find(u => u.role === 'member') || users[2]

    // Add more gallery images
    const galleryImages = [
      {
        title: 'Mosh Pit Chaos',
        description: 'Intense mosh pit during Black Metal Massacre',
        imageUrl: '/images/gallery/mosh-pit-chaos.jpg',
        thumbnailUrl: '/images/gallery/mosh-pit-chaos-thumb.jpg',
        tags: 'mosh,pit,concert,energy',
        featured: true,
        uploadedBy: adminUser.id
      },
      {
        title: 'Guitar Solo Moment',
        description: 'Epic guitar solo under red lights',
        imageUrl: '/images/gallery/guitar-solo.jpg',
        thumbnailUrl: '/images/gallery/guitar-solo-thumb.jpg',
        tags: 'guitar,solo,performance,stage',
        featured: false,
        uploadedBy: moderatorUser.id
      },
      {
        title: 'Drummer in Action',
        description: 'Brutal drumming session',
        imageUrl: '/images/gallery/drummer-action.jpg',
        thumbnailUrl: '/images/gallery/drummer-action-thumb.jpg',
        tags: 'drums,percussion,energy,live',
        featured: false,
        uploadedBy: memberUser.id
      },
      {
        title: 'Crowd Singalong',
        description: 'Devoted fans singing along',
        imageUrl: '/images/gallery/crowd-singalong.jpg',
        thumbnailUrl: '/images/gallery/crowd-singalong-thumb.jpg',
        tags: 'crowd,fans,community,singalong',
        featured: true,
        uploadedBy: adminUser.id
      },
      {
        title: 'Stage Lighting',
        description: 'Dramatic stage lighting setup',
        imageUrl: '/images/gallery/stage-lighting.jpg',
        thumbnailUrl: '/images/gallery/stage-lighting-thumb.jpg',
        tags: 'stage,lighting,atmosphere,production',
        featured: false,
        uploadedBy: moderatorUser.id
      },
      {
        title: 'Bassist Groove',
        description: 'Heavy bass groove moment',
        imageUrl: '/images/gallery/bassist-groove.jpg',
        thumbnailUrl: '/images/gallery/bassist-groove-thumb.jpg',
        tags: 'bass,groove,rhythm,performance',
        featured: false,
        uploadedBy: memberUser.id
      },
      {
        title: 'Vocalist Scream',
        description: 'Powerful vocal performance',
        imageUrl: '/images/gallery/vocalist-scream.jpg',
        thumbnailUrl: '/images/gallery/vocalist-scream-thumb.jpg',
        tags: 'vocals,scream,performance,energy',
        featured: true,
        uploadedBy: adminUser.id
      },
      {
        title: 'Band Group Photo',
        description: 'Complete band lineup',
        imageUrl: '/images/gallery/band-group-photo.jpg',
        thumbnailUrl: '/images/gallery/band-group-photo-thumb.jpg',
        tags: 'band,lineup,group,photo',
        featured: false,
        uploadedBy: moderatorUser.id
      },
      {
        title: 'Merchandise Booth',
        description: 'Band merchandise and CDs',
        imageUrl: '/images/gallery/merch-booth.jpg',
        thumbnailUrl: '/images/gallery/merch-booth-thumb.jpg',
        tags: 'merchandise,cds,products,shop',
        featured: false,
        uploadedBy: memberUser.id
      },
      {
        title: 'Backstage Moments',
        description: 'Behind the scenes preparation',
        imageUrl: '/images/gallery/backstage-moments.jpg',
        thumbnailUrl: '/images/gallery/backstage-moments-thumb.jpg',
        tags: 'backstage,behind,scenes,preparation',
        featured: false,
        uploadedBy: adminUser.id
      },
      {
        title: 'Fan Tattoos',
        description: 'Devoted fans showing their black metal tattoos',
        imageUrl: '/images/gallery/fan-tattoos.jpg',
        thumbnailUrl: '/images/gallery/fan-tattoos-thumb.jpg',
        tags: 'tattoos,fans,devotion,art',
        featured: true,
        uploadedBy: moderatorUser.id
      },
      {
        title: 'Sound Check',
        description: 'Band doing sound check before show',
        imageUrl: '/images/gallery/sound-check.jpg',
        thumbnailUrl: '/images/gallery/sound-check-thumb.jpg',
        tags: 'sound,check,preparation,technical',
        featured: false,
        uploadedBy: memberUser.id
      },
      {
        title: 'Stage Diving',
        description: 'Brave fan diving into the crowd',
        imageUrl: '/images/gallery/stage-diving.jpg',
        thumbnailUrl: '/images/gallery/stage-diving-thumb.jpg',
        tags: 'stage,diving,crowd,interaction',
        featured: true,
        uploadedBy: adminUser.id
      },
      {
        title: 'Drum Kit Close Up',
        description: 'Detailed view of the drum setup',
        imageUrl: '/images/gallery/drum-kit-closeup.jpg',
        thumbnailUrl: '/images/gallery/drum-kit-closeup-thumb.jpg',
        tags: 'drums,equipment,detail,setup',
        featured: false,
        uploadedBy: moderatorUser.id
      },
      {
        title: 'Guitar Pedalboard',
        description: 'Complex guitar effects setup',
        imageUrl: '/images/gallery/guitar-pedalboard.jpg',
        thumbnailUrl: '/images/gallery/guitar-pedalboard-thumb.jpg',
        tags: 'guitar,pedals,effects,setup',
        featured: false,
        uploadedBy: memberUser.id
      },
      {
        title: 'Venue Exterior',
        description: 'The Underground Hall venue at night',
        imageUrl: '/images/gallery/venue-exterior.jpg',
        thumbnailUrl: '/images/gallery/venue-exterior-thumb.jpg',
        tags: 'venue,exterior,architecture,night',
        featured: false,
        uploadedBy: adminUser.id
      },
      {
        title: 'Lighting Rig',
        description: 'Professional lighting equipment',
        imageUrl: '/images/gallery/lighting-rig.jpg',
        thumbnailUrl: '/images/gallery/lighting-rig-thumb.jpg',
        tags: 'lighting,rig,equipment,production',
        featured: false,
        uploadedBy: moderatorUser.id
      },
      {
        title: 'Audience Perspective',
        description: 'View from the crowd',
        imageUrl: '/images/gallery/audience-perspective.jpg',
        thumbnailUrl: '/images/gallery/audience-perspective-thumb.jpg',
        tags: 'audience,crowd,view,experience',
        featured: true,
        uploadedBy: memberUser.id
      },
      {
        title: 'Band Entrance',
        description: 'Dramatic band entrance on stage',
        imageUrl: '/images/gallery/band-entrance.jpg',
        thumbnailUrl: '/images/gallery/band-entrance-thumb.jpg',
        tags: 'entrance,stage,dramatic,performance',
        featured: false,
        uploadedBy: adminUser.id
      },
      {
        title: 'Encore Moment',
        description: 'Band returning for encore',
        imageUrl: '/images/gallery/encore-moment.jpg',
        thumbnailUrl: '/images/gallery/encore-moment-thumb.jpg',
        tags: 'encore,return,performance,energy',
        featured: true,
        uploadedBy: moderatorUser.id
      }
    ]

    // Insert all gallery images
    const createdImages = await Promise.all(
      galleryImages.map(image => 
        db.galleryImage.create({
          data: image
        })
      )
    )

    console.log(`✅ Successfully added ${createdImages.length} new gallery images`)

    // Update community stats
    const totalGalleryCount = await db.galleryImage.count()
    
    await db.communityStats.upsert({
      where: { id: 'community-stats' },
      update: {
        galleryCount: totalGalleryCount,
        lastUpdated: new Date()
      },
      create: {
        id: 'community-stats',
        memberCount: await db.user.count(),
        eventCount: await db.event.count(),
        trackCount: await db.musicTrack.count(),
        forumPostCount: await db.forumPost.count(),
        galleryCount: totalGalleryCount
      }
    })

    console.log(`✅ Updated gallery count to ${totalGalleryCount} images`)
    console.log('🤘 Gallery data successfully added to Black March Community!')
    
  } catch (error) {
    console.error('❌ Error adding gallery data:', error)
    throw error
  }
}

addGalleryData()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })