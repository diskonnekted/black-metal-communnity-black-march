import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const tracks = await db.musicTrack.findMany({
      include: {
        uploader: {
          select: {
            id: true,
            username: true,
            name: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json(tracks)
  } catch (error) {
    console.error('Error fetching music tracks:', error)
    return NextResponse.json(
      { error: 'Failed to fetch music tracks' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    const { title, artist, album, genre, duration, description, uploadedBy } = data

    const track = await db.musicTrack.create({
      data: {
        title,
        artist,
        album,
        genre: genre || 'black metal',
        duration,
        description,
        uploadedBy
      },
      include: {
        uploader: {
          select: {
            id: true,
            username: true,
            name: true
          }
        }
      }
    })

    return NextResponse.json(track, { status: 201 })
  } catch (error) {
    console.error('Error creating music track:', error)
    return NextResponse.json(
      { error: 'Failed to create music track' },
      { status: 500 }
    )
  }
}