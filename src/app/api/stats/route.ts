import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    // Get counts from all tables
    const [
      memberCount,
      eventCount,
      trackCount,
      forumPostCount,
      galleryCount
    ] = await Promise.all([
      db.user.count(),
      db.event.count(),
      db.musicTrack.count(),
      db.forumPost.count(),
      db.galleryImage.count()
    ])

    // Update or create community stats
    const stats = await db.communityStats.upsert({
      where: { id: 'community-stats' },
      update: {
        memberCount,
        eventCount,
        trackCount,
        forumPostCount,
        galleryCount,
        lastUpdated: new Date()
      },
      create: {
        id: 'community-stats',
        memberCount,
        eventCount,
        trackCount,
        forumPostCount,
        galleryCount
      }
    })

    return NextResponse.json(stats)
  } catch (error) {
    console.error('Error fetching community stats:', error)
    return NextResponse.json(
      { error: 'Failed to fetch community stats' },
      { status: 500 }
    )
  }
}