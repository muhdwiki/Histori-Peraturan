/**
 * Image Utilities for Kronik Sejarah & Regulasi RI
 * Handles Google Drive image link conversions, direct URLs, and Base64 previews
 */

/**
 * Converts Google Drive sharing URLs or standard URLs into directly viewable image URLs
 */
export function getImageDisplayUrl(url?: string): string {
  if (!url) return '';
  const trimmed = url.trim();

  // If local asset path, base64 data URL, or blob
  if (
    trimmed.startsWith('data:image') ||
    trimmed.startsWith('blob:') ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('./')
  ) {
    return trimmed;
  }

  // Handle Google Drive links
  if (trimmed.includes('drive.google.com') || trimmed.includes('docs.google.com')) {
    // Match /file/d/{ID}
    const fileIdMatch = trimmed.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    if (fileIdMatch && fileIdMatch[1]) {
      // Use Google Drive direct thumbnail renderer with high resolution
      return `https://drive.google.com/thumbnail?id=${fileIdMatch[1]}&sz=w1200`;
    }

    // Match id={ID} query parameter
    const queryIdMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    if (queryIdMatch && queryIdMatch[1]) {
      return `https://drive.google.com/thumbnail?id=${queryIdMatch[1]}&sz=w1200`;
    }
  }

  return trimmed;
}

/**
 * Checks if a URL string looks like an image URL or data URI
 */
export function isValidImageUrl(url?: string): boolean {
  if (!url) return false;
  const trimmed = url.trim().toLowerCase();
  return (
    trimmed.startsWith('data:image/') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('/') ||
    /\.(jpg|jpeg|png|webp|svg|gif|avif)(\?.*)?$/i.test(trimmed)
  );
}
