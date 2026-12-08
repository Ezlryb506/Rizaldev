import { ImageResponse } from 'next/og';

export const alt = 'Arizal Winangun — Full-Stack Developer & Systems Engineer';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#0B0E11',
          color: '#F3F5F7',
          padding: '48px',
          fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            backgroundColor: '#12161B',
            border: '1px solid #2B333E',
            borderRadius: '18px',
            padding: '44px 48px',
          }}
        >
          {/* Header Row */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                backgroundColor: 'rgba(52, 211, 153, 0.12)',
                border: '1px solid rgba(52, 211, 153, 0.35)',
                color: '#34D399',
                borderRadius: '999px',
                padding: '8px 18px',
                fontSize: '16px',
                fontWeight: 600,
                letterSpacing: '0.06em',
              }}
            >
              <span>ENGINEERING DOSSIER · 2026</span>
            </div>
            <div
              style={{
                display: 'flex',
                fontSize: '16px',
                color: '#94A0AD',
                letterSpacing: '0.04em',
              }}
            >
              github.com/Ezlryb506 · Indonesia
            </div>
          </div>

          {/* Identity Block */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
            }}
          >
            <div
              style={{
                fontSize: '64px',
                fontWeight: 800,
                lineHeight: 1.08,
                letterSpacing: '-0.03em',
                color: '#F3F5F7',
              }}
            >
              Arizal Winangun
            </div>
            <div
              style={{
                fontSize: '30px',
                fontWeight: 700,
                color: '#34D399',
              }}
            >
              Full-Stack Developer &amp; Systems Engineer
            </div>
            <div
              style={{
                fontSize: '22px',
                lineHeight: 1.45,
                color: '#C6CDD5',
                maxWidth: '940px',
              }}
            >
              Enterprise web platforms, Computer Vision &amp; IoT prototypes, and spec-driven AI coding automation with Antigravity.
            </div>
          </div>

          {/* Bottom Credentials Strip */}
          <div
            style={{
              display: 'flex',
              gap: '20px',
              width: '100%',
            }}
          >
            <div
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
                backgroundColor: '#1A2028',
                border: '1px solid #2B333E',
                borderRadius: '12px',
                padding: '18px 20px',
              }}
            >
              <span style={{ fontSize: '14px', color: '#94A0AD', letterSpacing: '0.05em' }}>
                PT DENSO INTERNSHIP
              </span>
              <span style={{ fontSize: '20px', fontWeight: 700, color: '#F3F5F7' }}>
                7 Enterprise Systems &amp; QA
              </span>
            </div>

            <div
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
                backgroundColor: '#1A2028',
                border: '1px solid #2B333E',
                borderRadius: '12px',
                padding: '18px 20px',
              }}
            >
              <span style={{ fontSize: '14px', color: '#94A0AD', letterSpacing: '0.05em' }}>
                UNIVERSITAS BANI SALEH
              </span>
              <span style={{ fontSize: '20px', fontWeight: 700, color: '#F3F5F7' }}>
                S1 Informatics · GPA 3.76
              </span>
            </div>

            <div
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
                backgroundColor: '#1A2028',
                border: '1px solid #2B333E',
                borderRadius: '12px',
                padding: '18px 20px',
              }}
            >
              <span style={{ fontSize: '14px', color: '#94A0AD', letterSpacing: '0.05em' }}>
                CAPABILITIES &amp; AI
              </span>
              <span style={{ fontSize: '20px', fontWeight: 700, color: '#F3F5F7' }}>
                Next.js · CI3 · YOLO · Antigravity
              </span>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
