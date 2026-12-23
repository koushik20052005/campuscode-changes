import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import campuscodeLogoMark from '../assets/campuscode-logo-mark.png';

const SAMPLE_STUDENTS = {
  'CC-AMB-0001': { name: 'KOUSHIK', validTill: '31 Dec 2027' },
  'CC-240128': { name: 'AARAV SHARMA', validTill: '31 Dec 2027' },
};

export default function PublicIdPage({ ccId }) {
  const [qrImage, setQrImage] = useState('');
  const student = SAMPLE_STUDENTS[ccId] || { name: 'STUDENT', validTill: '31 Dec 2027' };
  const idUrl = `${window.location.origin}/id/${encodeURIComponent(ccId)}`;

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(idUrl, { width: 320, margin: 1, errorCorrectionLevel: 'M', color: { dark: '#111111', light: '#ffffff' } })
      .then((url) => { if (active) setQrImage(url); })
      .catch(() => { if (active) setQrImage(''); });
    return () => { active = false; };
  }, [idUrl]);

  return (
    <main style={{ minHeight: '100vh', background: '#07070c', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '28px 16px', boxSizing: 'border-box', fontFamily: 'Inter, Arial, sans-serif' }}>
      <article aria-label={`CampusCode Verified Student ID ${ccId}`} style={{ position: 'relative', width: 'min(420px, 100%)', background: 'radial-gradient(ellipse 90% 34% at 50% 0%, #2b2650 0%, #17142e 55%, #0b0b10 100%)', border: '1px solid #34343f', borderRadius: 36, padding: '54px 28px 30px', boxSizing: 'border-box', textAlign: 'center', color: '#fff', overflow: 'hidden', boxShadow: '0 24px 70px rgba(0,0,0,.55)' }}>
        <div aria-hidden="true" style={{ width: 92, height: 20, border: '2px solid #4a4a55', borderRadius: 999, margin: '-34px auto 30px' }} />
        <img src={campuscodeLogoMark} alt="CampusCode logo" style={{ width: 76, height: 76, borderRadius: 20, objectFit: 'contain', background: '#000', padding: 14, boxSizing: 'content-box' }} />
        <h1 style={{ margin: '26px 0 8px', fontSize: 34, letterSpacing: 3, fontWeight: 800 }}>CAMPUSCODE</h1>
        <p style={{ margin: 0, color: '#8bcf19', letterSpacing: 5, fontSize: 15, fontWeight: 600 }}>VERIFIED STUDENT</p>
        <div aria-hidden="true" style={{ width: 150, height: 3, background: '#8bcf19', margin: '24px auto' }} />
        <h2 style={{ margin: '0 0 12px', fontSize: 36, letterSpacing: 2, fontWeight: 800 }}>{student.name}</h2>
        <p style={{ margin: '0 0 8px', color: '#b9b9c4', fontSize: 17 }}>ID&nbsp;&nbsp;{ccId}</p>
        <p style={{ margin: '0 0 26px', color: '#b9b9c4', fontSize: 16 }}>Valid till {student.validTill}</p>
        {qrImage ? <img src={qrImage} alt={`QR code linking to ${idUrl}`} style={{ width: 168, height: 168, background: '#fff', padding: 6, boxSizing: 'border-box' }} /> : <div style={{ width: 168, height: 168, margin: '0 auto', background: '#fff' }} />}
        <p style={{ margin: '18px 0 8px', color: '#8bcf19', letterSpacing: 3, fontWeight: 700, fontSize: 14 }}>SCAN FOR LIVE ID</p>
        <p style={{ margin: 0, color: '#b9b9c4', fontSize: 15 }}>campuscode.co.in</p>
        <div aria-hidden="true" style={{ height: 2, background: '#8bcf19', margin: '34px -8px 0' }} />
      </article>
      <p style={{ color: '#8a8a96', fontSize: 13, marginTop: 18 }}>Preview — sample student data. Live version will load the real student by CampusCode ID.</p>
    </main>
  );
}
