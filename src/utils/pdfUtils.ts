/**
 * Utility functions for Google Drive and external PDF preview & linking
 */

export function isGoogleDriveUrl(url?: string): boolean {
  if (!url) return false;
  return url.includes('drive.google.com') || url.includes('docs.google.com');
}

/**
 * Transforms standard Google Drive sharing links into embeddable /preview links:
 * e.g. https://drive.google.com/file/d/12345/view?usp=sharing -> https://drive.google.com/file/d/12345/preview
 */
export function getPdfPreviewUrl(url?: string): string {
  if (!url) return '';
  const trimmed = url.trim();

  // Match /file/d/{ID}
  const fileIdMatch = trimmed.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (fileIdMatch && fileIdMatch[1]) {
    return `https://drive.google.com/file/d/${fileIdMatch[1]}/preview`;
  }

  // Match id={ID} query param
  const queryIdMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (queryIdMatch && queryIdMatch[1] && trimmed.includes('drive.google.com')) {
    return `https://drive.google.com/file/d/${queryIdMatch[1]}/preview`;
  }

  // Regular URL or already preview URL
  return trimmed;
}

/**
 * Returns a direct download or web view link for Google Drive or direct PDF
 */
export function getPdfDirectViewUrl(url?: string): string {
  if (!url) return '';
  return url.trim();
}
