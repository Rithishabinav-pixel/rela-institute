import fs from 'node:fs/promises'
import path from 'node:path'
import crypto from 'node:crypto'
import { sanitizeOriginalFileName } from './form-security.js'

const ALLOWED_REPORT_MIME_EXTENSIONS = {
  'application/pdf': 'pdf',
  'image/jpeg': 'jpg',
  'image/png': 'png',
}

const MAX_REPORT_SIZE_BYTES = 5 * 1024 * 1024
const MAX_REPORT_FILES = 5

const REPORT_STORAGE_DIR = path.join(process.cwd(), 'private-uploads', 'appointment-reports')

export function isAllowedReportType(mimeType) {
  return Object.prototype.hasOwnProperty.call(ALLOWED_REPORT_MIME_EXTENSIONS, mimeType)
}

export function isAllowedReportFileCount(count) {
  return count > 0 && count <= MAX_REPORT_FILES
}

function matchesSignature(buffer, extension) {
  if (buffer.length < 4) return false

  if (extension === 'pdf') {
    return buffer.toString('ascii', 0, 4) === '%PDF'
  }

  if (extension === 'jpg') {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff
  }

  if (extension === 'png') {
    return buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47
  }

  return false
}

export async function saveUploadedReport(file) {
  const extension = ALLOWED_REPORT_MIME_EXTENSIONS[file.type]
  if (!extension) {
    throw new Error('Unsupported file type. Please upload a PDF, JPG, or PNG file.')
  }

  if (file.size > MAX_REPORT_SIZE_BYTES) {
    throw new Error('File is too large. Maximum size is 5MB per file.')
  }

  const buffer = Buffer.from(await file.arrayBuffer())

  if (!matchesSignature(buffer, extension)) {
    throw new Error('The uploaded file does not match a valid PDF/JPG/PNG document.')
  }

  const fileName = `${Date.now()}-${crypto.randomBytes(8).toString('hex')}.${extension}`

  await fs.mkdir(REPORT_STORAGE_DIR, { recursive: true })
  await fs.writeFile(path.join(REPORT_STORAGE_DIR, fileName), buffer)

  return {
    storedPath: fileName,
    originalName: sanitizeOriginalFileName(file.name),
    size: buffer.length,
  }
}

export async function readStoredReport(storedPath) {
  if (!storedPath || typeof storedPath !== 'string') return null

  const resolved = path.resolve(REPORT_STORAGE_DIR, storedPath)
  if (!resolved.startsWith(REPORT_STORAGE_DIR + path.sep)) return null

  try {
    return await fs.readFile(resolved)
  } catch {
    return null
  }
}

export async function deleteStoredReport(storedPath) {
  if (!storedPath || typeof storedPath !== 'string') return

  const resolved = path.resolve(REPORT_STORAGE_DIR, storedPath)
  if (!resolved.startsWith(REPORT_STORAGE_DIR + path.sep)) return

  await fs.unlink(resolved).catch(() => {})
}
