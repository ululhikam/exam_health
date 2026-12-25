export function formatDuration(totalSeconds) {
  const secs = totalSeconds ?? 0
  const mins = Math.floor(secs / 60)
  const rem = secs % 60
  if (mins === 0) return `${rem} detik`
  return `${mins} menit ${rem} detik`
}

export function formatDateTime(iso) {
  if (!iso) return '-'
  return new Date(iso).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function formatDateLong(isoOrDate) {
  const dateObj = isoOrDate ? new Date(isoOrDate) : new Date()
  return dateObj.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function generateCertificateNumber(prefix = 'MC') {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const randomCode = Math.random().toString(36).substring(2, 7).toUpperCase()
  return `${prefix}/${year}${month}/${randomCode}`
}

/**
 * Mengubah link YouTube/Vimeo menjadi embed URL, atau mendeteksi direct video (.mp4/.webm).
 */
export function parseVideoSource(url) {
  if (!url || !url.trim()) return null
  const clean = url.trim()

  // YouTube watch / share / shorts / embed
  const ytMatch = clean.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/
  )
  if (ytMatch) {
    return {
      type: 'iframe',
      src: `https://www.youtube.com/embed/${ytMatch[1]}?rel=0`,
    }
  }

  // Vimeo
  const vimeoMatch = clean.match(/vimeo\.com\/(?:video\/)?(\d+)/)
  if (vimeoMatch) {
    return {
      type: 'iframe',
      src: `https://player.vimeo.com/video/${vimeoMatch[1]}`,
    }
  }

  // Direct video file or other embeddable link
  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(clean)) {
    return {
      type: 'video',
      src: clean,
    }
  }

  return {
    type: 'iframe',
    src: clean,
  }
}
