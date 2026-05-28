const PLACEHOLDER = 'https://imgbb.com/xxx';

// ImgBB mengubah CDN domain dari i.ibb.co → i.ibb.co.com
function fixImgBBUrl(url: string): string {
  return url.replace(/^https:\/\/i\.ibb\.co\/(?!com)/, 'https://i.ibb.co.com/');
}

export function isValidImageUrl(url: string): boolean {
  return Boolean(url) && url !== PLACEHOLDER && url.startsWith('http');
}

export function proxyUrl(url: string): string {
  if (!isValidImageUrl(url)) return '';
  return `/api/img?url=${encodeURIComponent(fixImgBBUrl(url))}`;
}
