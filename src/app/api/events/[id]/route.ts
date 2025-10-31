import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const eventId = params.id

    // First delete associated bands
    await db.eventBand.deleteMany({
      where: { eventId }
    })

    // Then delete the event
    await db.event.delete({
      where: { id: eventId }
    })

    return NextResponse.json({ message: 'Event deleted successfully' })
  } catch (error) {
    console.error('Error deleting event:', error)
    return NextResponse.json(
      { error: 'Failed to delete event' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const eventId = params.id
    const data = await request.json()
    const { title, description, date, location, venue, price, status, bands } = data

    // Update event
    const event = await db.event.update({
      where: { id: eventId },
      data: {
        title,
        description,
        date: new Date(date),
        location,
        venue,
        price,
        status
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

    // Update bands if provided
    if (bands) {
      // Delete existing bands
      await db.eventBand.deleteMany({
        where: { eventId }
      })

      // Create new bands
      await db.eventBand.createMany({
        data: bands.map((bandName: string) => ({
          eventId,
          name: bandName,
          bandId: bandName.toLowerCase().replace(/\s+/g, '-')
        }))
      })
    }

    return NextResponse.json(event)
  } catch (error) {
    console.error('Error updating event:', error)
    return NextResponse.json(
      { error: 'Failed to update event' },
      { status: 500 }
    )
  }
}