import { NextResponse } from 'next/server'
import { isAuthenticated } from '@/lib/admin-session'
import { retryFailedZohoEnquiries } from '@/lib/zoho'

// Re-sends every enquiry whose Zoho push failed (or never ran). Failed rows
// are also retried automatically after each new submission; this endpoint
// lets an admin (or a scheduled job) force a retry immediately.
export async function POST() {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const summary = await retryFailedZohoEnquiries({ limit: 50, minAgeMs: 60 * 1000 })
  return NextResponse.json({ ok: true, ...summary })
}
