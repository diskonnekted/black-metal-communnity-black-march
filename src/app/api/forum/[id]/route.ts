import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const postId = params.id

    // First delete associated replies
    await db.forumReply.deleteMany({
      where: { postId }
    })

    // Then delete the post
    await db.forumPost.delete({
      where: { id: postId }
    })

    return NextResponse.json({ message: 'Forum post deleted successfully' })
  } catch (error) {
    console.error('Error deleting forum post:', error)
    return NextResponse.json(
      { error: 'Failed to delete forum post' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const postId = params.id
    const data = await request.json()
    const { title, content, isPinned, isLocked } = data

    const post = await db.forumPost.update({
      where: { id: postId },
      data: {
        title,
        content,
        isPinned,
        isLocked
      },
      include: {
        author: {
          select: {
            id: true,
            username: true,
            name: true
          }
        },
        category: true
      }
    })

    return NextResponse.json(post)
  } catch (error) {
    console.error('Error updating forum post:', error)
    return NextResponse.json(
      { error: 'Failed to update forum post' },
      { status: 500 }
    )
  }
}