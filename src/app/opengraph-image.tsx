import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'PetitCrochet — Crochê Artesanal de Alto Padrão'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: 'linear-gradient(135deg, #FAF9F6 0%, #F5EDE0 40%, #EBD7B4 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'serif',
          position: 'relative',
        }}
      >
        {/* Decorative top-right circle */}
        <div
          style={{
            position: 'absolute',
            top: -80,
            right: -80,
            width: 320,
            height: 320,
            borderRadius: '50%',
            border: '1px solid rgba(9,0,68,0.10)',
          }}
        />
        {/* Decorative bottom-left blur */}
        <div
          style={{
            position: 'absolute',
            bottom: -60,
            left: -60,
            width: 260,
            height: 260,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(9,0,68,0.08), transparent 70%)',
          }}
        />

        {/* Content */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 24,
            padding: '0 80px',
            textAlign: 'center',
          }}
        >
          {/* Brand name */}
          <div
            style={{
              fontSize: 72,
              fontWeight: 300,
              color: '#090044',
              letterSpacing: '-0.03em',
              lineHeight: 1,
            }}
          >
            PetitCrochet
          </div>

          {/* Divider */}
          <div
            style={{
              width: 60,
              height: 1,
              background: 'rgba(9,0,68,0.25)',
            }}
          />

          {/* Tagline */}
          <div
            style={{
              fontSize: 24,
              fontWeight: 400,
              color: '#917B65',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
            }}
          >
            Crochê Artesanal de Alto Padrão
          </div>

          {/* Sub */}
          <div
            style={{
              fontSize: 18,
              color: 'rgba(145,123,101,0.7)',
              maxWidth: 520,
              lineHeight: 1.6,
            }}
          >
            Peças exclusivas feitas à mão. Catálogo premium com encomendas personalizadas.
          </div>
        </div>
      </div>
    ),
    { ...size },
  )
}
