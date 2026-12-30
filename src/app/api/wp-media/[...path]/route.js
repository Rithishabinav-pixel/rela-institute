import { NextResponse } from 'next/server'
import { WP_MEDIA_ORIGIN, WP_MEDIA_AUTH_HEADER } from '@/app/articles/wordpress'

const ALLOWED_PREFIX = 'wp-content/uploads/'
const ALLOWED_CONTENT_TYPES = [/^image\//i, /^application\/pdf$/i]

export async function GET(_request, { params }) {
  const { path: segments } = await params
  const relativePath = (segments || []).join('/')

  if (!relativePath.startsWith(ALLOWED_PREFIX) || relativePath.includes('..')) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 })
  }

  let upstream
  try {
    upstream = await fetch(`${WP_MEDIA_ORIGIN}/${relativePath}`, {
      headers: WP_MEDIA_AUTH_HEADER ? { Authorization: WP_MEDIA_AUTH_HEADER } : undefined,
      next: { revalidate: 86400 },
    })
  } catch {
    return NextResponse.json({ error: 'Could not fetch media' }, { status: 502 })
  }

  if (!upstream.ok) {
    return NextResponse.json({ error: 'Not found' }, { status: upstream.status === 404 ? 404 : 502 })
  }

  const contentType = upstream.headers.get('content-type') || ''
  if (!ALLOWED_CONTENT_TYPES.some((pattern) => pattern.test(contentType))) {
    return NextResponse.json({ error: 'Unsupported media type' }, { status: 415 })
  }

  const body = await upstream.arrayBuffer()
  return new NextResponse(body, {
    headers: {
      'Content-Type': contentType,
      'Cache-Control': 'public, max-age=86400, immutable',
    },
  })
}
