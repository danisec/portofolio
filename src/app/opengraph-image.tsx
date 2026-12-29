import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import hero from '@/data/hero';
import { siteConfig } from '@/lib/site';

export const alt = siteConfig.title;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const assets = join(process.cwd(), 'src/assets');

export default async function OpengraphImage() {
  const [regular, semibold, portrait] = await Promise.all([
    readFile(join(assets, 'fonts/inter-latin-400-normal.woff')),
    readFile(join(assets, 'fonts/inter-latin-600-normal.woff')),
    // JPEG copy of the profile photo: the image renderer cannot decode WebP.
    readFile(join(assets, 'dani-share.jpg'), 'base64'),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 80,
        backgroundColor: '#ffffff',
        color: '#0f172a',
        fontFamily: 'Inter',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', width: 600 }}>
        <span style={{ fontSize: 32, fontWeight: 600 }}>{siteConfig.name}</span>
        <span
          style={{
            marginTop: 20,
            fontSize: 56,
            fontWeight: 600,
            lineHeight: 1.1,
            letterSpacing: -1.2,
          }}
        >
          {hero.headline}
        </span>
        <span style={{ marginTop: 28, fontSize: 28, color: '#334155' }}>{siteConfig.role}</span>
        <span style={{ marginTop: 16, fontSize: 28, color: '#155dfc' }}>
          {siteConfig.url.replace(/^https?:\/\//, '')}
        </span>
      </div>
      <img
        src={`data:image/jpeg;base64,${portrait}`}
        alt=""
        width={380}
        height={470}
        style={{ borderRadius: 16 }}
      />
    </div>,
    {
      ...size,
      fonts: [
        { name: 'Inter', data: regular, weight: 400 },
        { name: 'Inter', data: semibold, weight: 600 },
      ],
    },
  );
}
