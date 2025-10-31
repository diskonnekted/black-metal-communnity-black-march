import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const trackId = params.id

    await db.musicTrack.delete({
      where: { id: trackId }
    })

    return NextResponse.json({ message: 'Music track deleted successfully' })
  } catch (error) {
    console.error('Error deleting music track:', error)
    return NextResponse.json(
      { error: 'Failed to delete music track' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const trackId = params.id
    const data = await request.json()
    const { title, artist, album, genre, duration, description } = data

    const track = await db.musicTrack.update({
      where: { id: trackId },
      data: {
        title,
        artist,
        album,
        genre,
        duration,
        description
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

    return NextResponse.json(track)
  } catch (error) {
    console.error('Error updating music track:', error)
    return NextResponse.json(
      { error: 'Failed to update music track' },
      { status: 500 }
    )
  }
}