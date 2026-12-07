import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const users = await prisma.user.findMany({
      orderBy: { createdAt: 'asc' },
    })
    return NextResponse.json(users)
  } catch (error) {
    console.error('Error fetching users:', error)
    return NextResponse.json({ error: 'Failed to fetch users' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const name = typeof body.name === 'string' ? body.name.trim() : ''
    const age = Number(body.age)

    if (!name || name.length > 80) {
      return NextResponse.json({ error: 'Enter a name up to 80 characters' }, { status: 400 })
    }
    if (!Number.isInteger(age) || age < 0 || age > 120) {
      return NextResponse.json({ error: 'Enter an age from 0 to 120' }, { status: 400 })
    }

    const existingCount = await prisma.user.count()
    const user = await prisma.user.create({
      data: { name, age },
    })

    if (existingCount === 0) {
      await prisma.healthReport.updateMany({
        where: { userId: null },
        data: { userId: user.id },
      })
    }

    return NextResponse.json(user, { status: 201 })
  } catch (error) {
    console.error('Error creating user:', error)
    return NextResponse.json({ error: 'Failed to create user' }, { status: 500 })
  }
}
