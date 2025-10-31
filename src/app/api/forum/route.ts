import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const posts = await db.forumPost.findMany({
      include: {
        author: {
          select: {
            id: true,
            username: true,
            name: true
          }
        },
        category: true,
        replies: {
          include: {
            author: {
              select: {
                id: true,
                username: true,
                name: true
              }
            }
          }
        },
        _count: {
          select: {
            replies: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    // Format the response to include reply count
    const formattedPosts = posts.map(post => ({
      ...post,
      replyCount: post._count.replies
    }))

    return NextResponse.json(formattedPosts)
  } catch (error) {
    console.error('Error fetching forum posts:', error)
    return NextResponse.json(
      { error: 'Failed to fetch forum posts' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    const { title, content, authorId, categoryId } = data

    const post = await db.forumPost.create({
      data: {
        title,
        content,
        authorId,
        categoryId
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

    return NextResponse.json(post, { status: 201 })
  } catch (error) {
    console.error('Error creating forum post:', error)
    return NextResponse.json(
      { error: 'Failed to create forum post' },
      { status: 500 }
    )
  }
}