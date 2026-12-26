import { NextResponse } from 'next/server'
import { isAuthenticated } from '@/lib/admin-session'
import { saveDepartmentClinicalHeadsAdmin } from '@/lib/clinical-heads'

export async function PUT(request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  let body
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  const { departmentId, doctorIds } = body ?? {}
  if (!Array.isArray(doctorIds)) {
    return NextResponse.json({ error: 'doctorIds array is required' }, { status: 400 })
  }

  try {
    const result = await saveDepartmentClinicalHeadsAdmin(departmentId, doctorIds)
    return NextResponse.json(result)
  } catch (error) {
    if (error.validation) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }
    return NextResponse.json({ error: 'Could not save the Clinical Heads. Please try again.' }, { status: 500 })
  }
}
