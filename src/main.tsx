import './nexora.css';
import { FONTS } from './fonts';
import { LOGO } from './logo';
import { LOGOS } from './logos';
const el = document.getElementById('root') as HTMLElement;
(window as any).__nxRoot = el;
(window as any).__saltLogo = LOGO;
(window as any).__saltLogos = LOGOS;
const loads = FONTS.map((f) => {
    const bin = atob(f.b);
    const buf = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
    const face = new FontFace('IBM Plex Sans Arabic', buf.buffer, { weight: f.w, unicodeRange: f.r } as any);
    return face.load().then((x) => { document.fonts.add(x); }).catch(() => {});
});
Promise.all(loads).then(() => {
    // @ts-ignore
    return import('./nexora.js');
});
