import { NextResponse } from 'next/server'
import { isAuthenticated } from '@/lib/admin-session'
import { reorderDepartmentsAdmin } from '@/lib/departments'

export async function POST(request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  let body
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  const { orderedIds } = body ?? {}
  if (!Array.isArray(orderedIds)) {
    return NextResponse.json({ error: 'orderedIds array is required' }, { status: 400 })
  }

  try {
    const departments = await reorderDepartmentsAdmin(orderedIds)
    return NextResponse.json({ departments })
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 })
  }
}
