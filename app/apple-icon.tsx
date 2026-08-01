import { ImageResponse } from 'next/og'

export const size = {
  width: 180,
  height: 180,
}

export const contentType = 'image/png'

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#050505',
          color: '#ffffff',
          fontSize: 78,
          fontWeight: 800,
          letterSpacing: '-0.05em',
          fontFamily: 'Arial Black, Helvetica Neue, Arial, sans-serif',
          borderRadius: 36,
        }}
      >
        JP
        <div
          style={{
            width: 72,
            height: 3,
            background: 'rgba(255,255,255,0.55)',
            marginTop: 8,
          }}
        />
      </div>
    ),
    { ...size }
  )
}
