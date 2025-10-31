import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const events = await db.event.findMany({
      include: {
        bands: true,
        organizer: {
          select: {
            id: true,
            username: true,
            name: true
          }
        }
      },
      orderBy: {
        date: 'asc'
      }
    })

    return NextResponse.json(events)
  } catch (error) {
    console.error('Error fetching events:', error)
    return NextResponse.json(
      { error: 'Failed to fetch events' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    const { title, description, date, location, venue, price, bands, organizerId } = data

    const event = await db.event.create({
      data: {
        title,
        description,
        date: new Date(date),
        location,
        venue,
        price,
        organizerId,
        bands: {
          create: bands.map((bandName: string) => ({
            name: bandName,
            bandId: bandName.toLowerCase().replace(/\s+/g, '-')
          }))
        }
      },
      include: {
        bands: true,
        organizer: {
          select: {
            id: true,
            username: true,
            name: true
          }
        }
      }
    })

    return NextResponse.json(event, { status: 201 })
  } catch (error) {
    console.error('Error creating event:', error)
    return NextResponse.json(
      { error: 'Failed to create event' },
      { status: 500 }
    )
  }
}