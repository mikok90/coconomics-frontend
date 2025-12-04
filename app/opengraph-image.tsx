import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'Coconomics'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default async function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 128,
          background: '#18181b',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
        }}
      >
        <div style={{ fontWeight: 900, marginBottom: 20 }}>Coconomics</div>
        <div style={{ fontSize: 48, opacity: 0.9 }}>Portfolio Manager</div>
      </div>
    ),
    {
      ...size,
    }
  )
}
