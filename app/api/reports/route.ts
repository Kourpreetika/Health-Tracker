import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const userId = request.nextUrl.searchParams.get('userId')
    const reports = await prisma.healthReport.findMany({
      where: userId ? { userId } : undefined,
      orderBy: {
        testDate: 'desc',
      },
    })
    return NextResponse.json(reports)
  } catch (error) {
    console.error('Error fetching reports:', error)
    return NextResponse.json(
      { error: 'Failed to fetch reports' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, testType, testDate, value, unit, normalRangeMin, normalRangeMax, notes } = body

    if (!userId || !testType || !testDate) {
      return NextResponse.json(
        { error: 'User, test type, and date are required' },
        { status: 400 }
      )
    }

    const report = await prisma.healthReport.create({
      data: {
        userId,
        testType,
        testDate: new Date(testDate),
        value: value ? parseFloat(value) : null,
        unit: unit || null,
        normalRangeMin: normalRangeMin ? parseFloat(normalRangeMin) : null,
        normalRangeMax: normalRangeMax ? parseFloat(normalRangeMax) : null,
        notes: notes || null,
      },
    })

    return NextResponse.json(report, { status: 201 })
  } catch (error) {
    console.error('Error creating report:', error)
    return NextResponse.json(
      { error: 'Failed to create report' },
      { status: 500 }
    )
  }
}

