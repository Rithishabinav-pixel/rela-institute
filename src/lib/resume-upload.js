import fs from 'node:fs/promises'
import path from 'node:path'
import crypto from 'node:crypto'
import { sanitizeOriginalFileName } from './form-security.js'

const ALLOWED_RESUME_MIME_EXTENSIONS = {
  'application/pdf': 'pdf',
  'application/msword': 'doc',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx',
  'image/png': 'png',
  'image/jpeg': 'jpg',
}

const MAX_RESUME_SIZE_BYTES = 5 * 1024 * 1024

const PRIVATE_UPLOADS_ROOT = path.join(process.cwd(), 'private-uploads')
const RESUME_STORAGE_DIR = path.join(PRIVATE_UPLOADS_ROOT, 'resumes')

// Callers that want a dedicated storage directory (e.g. a specific form's
// attachments) pass { subdir }; everything else keeps writing to/reading
// from the shared resumes dir exactly as before.
function resolveStorageDir(subdir) {
  return subdir ? path.join(PRIVATE_UPLOADS_ROOT, subdir) : RESUME_STORAGE_DIR
}

export function isAllowedResumeType(mimeType) {
  return Object.prototype.hasOwnProperty.call(ALLOWED_RESUME_MIME_EXTENSIONS, mimeType)
}

function matchesSignature(buffer, extension) {
  if (buffer.length < 4) return false

  if (extension === 'pdf') {
    return buffer.toString('ascii', 0, 4) === '%PDF'
  }

  if (extension === 'doc') {
    return buffer[0] === 0xd0 && buffer[1] === 0xcf && buffer[2] === 0x11 && buffer[3] === 0xe0
  }

  if (extension === 'docx') {
    return buffer[0] === 0x50 && buffer[1] === 0x4b && buffer[2] === 0x03 && buffer[3] === 0x04
  }

  if (extension === 'png') {
    return buffer.length >= 8 && buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47
  }

  if (extension === 'jpg') {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff
  }

  return false
}

export async function saveUploadedResume(file, { subdir } = {}) {
  const extension = ALLOWED_RESUME_MIME_EXTENSIONS[file.type]
  if (!extension) {
    throw new Error('Unsupported file type. Please upload a PDF, DOC, or DOCX file.')
  }

  if (file.size > MAX_RESUME_SIZE_BYTES) {
    throw new Error('File is too large. Maximum size is 5MB.')
  }

  const buffer = Buffer.from(await file.arrayBuffer())

  if (!matchesSignature(buffer, extension)) {
    throw new Error('The uploaded file does not match a valid PDF/DOC/DOCX document.')
  }

  const fileName = `${Date.now()}-${crypto.randomBytes(8).toString('hex')}.${extension}`
  const storageDir = resolveStorageDir(subdir)

  await fs.mkdir(storageDir, { recursive: true })
  await fs.writeFile(path.join(storageDir, fileName), buffer)

  return {
    storedPath: fileName,
    originalName: sanitizeOriginalFileName(file.name),
    size: buffer.length,
  }
}

export async function readStoredResume(storedPath, { subdir } = {}) {
  if (!storedPath || typeof storedPath !== 'string') return null

  const storageDir = resolveStorageDir(subdir)
  const resolved = path.resolve(storageDir, storedPath)
  if (!resolved.startsWith(storageDir + path.sep)) return null

  try {
    return await fs.readFile(resolved)
  } catch {
    return null
  }
}

export async function deleteStoredResume(storedPath, { subdir } = {}) {
  if (!storedPath || typeof storedPath !== 'string') return

  const storageDir = resolveStorageDir(subdir)
  const resolved = path.resolve(storageDir, storedPath)
  if (!resolved.startsWith(storageDir + path.sep)) return

  await fs.unlink(resolved).catch(() => {})
}
