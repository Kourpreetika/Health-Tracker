import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    await prisma.healthReport.delete({
      where: { id },
    })

    return NextResponse.json({ message: 'Report deleted successfully' })
  } catch (error) {
    console.error('Error deleting report:', error)
    return NextResponse.json(
      { error: 'Failed to delete report' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()
    const { testType, testDate, value, unit, normalRangeMin, normalRangeMax, notes } = body

    const report = await prisma.healthReport.update({
      where: { id },
      data: {
        testType,
        testDate: new Date(testDate),
        value: value ? parseFloat(value) : null,
        unit: unit || null,
        normalRangeMin: normalRangeMin ? parseFloat(normalRangeMin) : null,
        normalRangeMax: normalRangeMax ? parseFloat(normalRangeMax) : null,
        notes: notes || null,
      },
    })

    return NextResponse.json(report)
  } catch (error) {
    console.error('Error updating report:', error)
    return NextResponse.json(
      { error: 'Failed to update report' },
      { status: 500 }
    )
  }
}

