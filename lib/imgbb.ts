/**
 * lib/imgbb.ts
 * ImgBB API — upload gambar dari admin panel
 *
 * Free tier: 50 uploads/hari, max 32MB per gambar
 * Response: URL langsung pakai di Sheets (kolom Foto_URL)
 */

const IMGBB_API_KEY = process.env.IMGBB_API_KEY!;
const IMGBB_UPLOAD_URL = 'https://api.imgbb.com/1/upload';

export interface ImgBBResponse {
  success: boolean;
  url: string;       // URL gambar langsung
  thumb_url: string; // URL thumbnail
  delete_url: string;
}

/**
 * Upload file gambar ke ImgBB
 * Dipanggil dari API route /api/upload (bukan langsung dari client)
 * karena API key harus tetap di server
 */
export async function uploadToImgBB(
  file: File | Buffer,
  filename?: string
): Promise<ImgBBResponse> {
  const formData = new FormData();

  if (file instanceof File) {
    formData.append('image', file);
  } else {
    // Convert Buffer ke Uint8Array untuk kompatibilitas
    const blob = new Blob([new Uint8Array(file)]);
    formData.append('image', blob, filename ?? 'image.jpg');
  }

  const res = await fetch(`${IMGBB_UPLOAD_URL}?key=${IMGBB_API_KEY}`, {
    method: 'POST',
    body: formData,
  });

  if (!res.ok) {
    throw new Error(`ImgBB upload gagal: ${res.status} ${res.statusText}`);
  }

  const data = await res.json();

  if (!data.success) {
    throw new Error('ImgBB upload gagal: response tidak sukses');
  }

  return {
    success: true,
    url: data.data.url,
    thumb_url: data.data.thumb?.url ?? data.data.url,
    delete_url: data.data.delete_url,
  };
}

/**
 * Upload dari base64 string (untuk preview di admin)
 */
export async function uploadBase64ToImgBB(
  base64: string,
  filename?: string
): Promise<ImgBBResponse> {
  const formData = new FormData();
  // ImgBB terima base64 langsung (tanpa prefix "data:image/...")
  const cleanBase64 = base64.replace(/^data:image\/\w+;base64,/, '');
  formData.append('image', cleanBase64);
  if (filename) formData.append('name', filename);

  const res = await fetch(`${IMGBB_UPLOAD_URL}?key=${IMGBB_API_KEY}`, {
    method: 'POST',
    body: formData,
  });

  if (!res.ok) {
    throw new Error(`ImgBB upload gagal: ${res.status}`);
  }

  const data = await res.json();

  if (!data.success) {
    throw new Error('ImgBB upload gagal');
  }

  return {
    success: true,
    url: data.data.url,
    thumb_url: data.data.thumb?.url ?? data.data.url,
    delete_url: data.data.delete_url,
  };
}
