import { NextRequest, NextResponse } from 'next/server';
import https from 'node:https';
import http from 'node:http';

function fetchExternal(url: string): Promise<{ buffer: Buffer; contentType: string }> {
  return new Promise((resolve, reject) => {
    const parsed = new URL(url);
    const isHttps = parsed.protocol === 'https:';
    const lib = isHttps ? https : http;

    const options = {
      hostname: parsed.hostname,
      port: parsed.port || (isHttps ? 443 : 80),
      path: parsed.pathname + parsed.search,
      method: 'GET',
      headers: { 'User-Agent': 'Mozilla/5.0' },
      ...(isHttps ? { rejectUnauthorized: false } : {}),
    };

    const req = lib.request(options, (res) => {
      if (res.statusCode && res.statusCode >= 400) {
        reject(new Error(`HTTP ${res.statusCode}`));
        return;
      }

      if (res.statusCode === 301 || res.statusCode === 302) {
        const location = res.headers.location;
        if (location) {
          fetchExternal(location).then(resolve).catch(reject);
          return;
        }
      }

      const chunks: Buffer[] = [];
      res.on('data', (chunk: Buffer) => chunks.push(chunk));
      res.on('end', () =>
        resolve({
          buffer: Buffer.concat(chunks),
          contentType: res.headers['content-type'] ?? 'image/jpeg',
        })
      );
      res.on('error', reject);
    });

    req.on('error', reject);
    req.end();
  });
}

export async function GET(req: NextRequest) {
  const raw = req.nextUrl.searchParams.get('url');
  if (!raw) {
    return new NextResponse('Missing url', { status: 400 });
  }

  let url: string;
  try {
    url = decodeURIComponent(raw);
    new URL(url); // validate format
  } catch {
    return new NextResponse('Invalid url', { status: 400 });
  }

  try {
    const { buffer, contentType } = await fetchExternal(url);

    return new NextResponse(new Uint8Array(buffer), {
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=604800, stale-while-revalidate=2592000',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch (err) {
    console.error('[/api/img]', err);
    return new NextResponse('Failed to fetch image', { status: 502 });
  }
}
