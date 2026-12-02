/* ------------------------------------------------------------------
   icons.js — every trade good drawn as an inline SVG glyph.
   No image files, no licensing, no network requests. Each glyph is
   authored in a 0 0 48 48 box and inherits sizing from its container.
   ------------------------------------------------------------------ */

const ICONS = {
  amber: `
    <path d="M24 5c7 6 12 12 12 21 0 8-5 13-12 13S12 34 12 26C12 17 17 11 24 5Z"
          fill="#e0921f" stroke="#8a4b0a" stroke-width="2" stroke-linejoin="round"/>
    <path d="M24 10c4 5 7 10 7 16 0 5-3 8-7 8" fill="#f5bf5a" opacity=".8"/>
    <ellipse cx="21" cy="24" rx="3" ry="5" fill="#5c3208" opacity=".55" transform="rotate(-20 21 24)"/>
    <circle cx="28" cy="17" r="1.6" fill="#fff" opacity=".7"/>`,

  amberlump: `
    <path d="M10 26 16 12l14-4 9 9-2 15-13 6-12-5Z"
          fill="#d9820f" stroke="#7d4207" stroke-width="2" stroke-linejoin="round"/>
    <path d="M16 12l7 10-7 12M23 22l16-5M23 22l1 16" stroke="#f7cf7d" stroke-width="1.6"
          fill="none" opacity=".75"/>`,

  beads: `
    <path d="M8 16c6 12 26 12 32 0" stroke="#8a5a2a" stroke-width="2" fill="none"/>
    <circle cx="11" cy="19" r="4.2" fill="#e0921f" stroke="#8a4b0a" stroke-width="1.6"/>
    <circle cx="20" cy="24" r="5"   fill="#f0a83a" stroke="#8a4b0a" stroke-width="1.6"/>
    <circle cx="29" cy="24" r="4.6" fill="#d9820f" stroke="#8a4b0a" stroke-width="1.6"/>
    <circle cx="37" cy="19" r="4"   fill="#f0a83a" stroke="#8a4b0a" stroke-width="1.6"/>
    <circle cx="18.4" cy="22" r="1.4" fill="#fff" opacity=".65"/>`,

  vessel: `
    <path d="M17 9h14l-2 5c5 3 8 8 8 14 0 7-6 12-13 12s-13-5-13-12c0-6 3-11 8-14Z"
          fill="#b9762e" stroke="#5e3410" stroke-width="2" stroke-linejoin="round"/>
    <path d="M31 14c4 1 6 4 6 7s-3 5-6 5" fill="none" stroke="#5e3410" stroke-width="2"/>
    <path d="M14 26h20" stroke="#e2b47a" stroke-width="2" opacity=".8"/>
    <path d="M20 12c-3 3-5 7-5 11" stroke="#e2b47a" stroke-width="1.6" fill="none" opacity=".7"/>`,

  saltcrystal: `
    <path d="M24 6 40 15v18L24 42 8 33V15Z" fill="#dfe9f2" stroke="#6d8296" stroke-width="2"
          stroke-linejoin="round"/>
    <path d="M24 6v14l16-5M24 20 8 15M24 20v22" stroke="#95acc0" stroke-width="1.6" fill="none"/>
    <path d="M24 6 40 15l-16 5Z" fill="#fff" opacity=".7"/>`,

  saltslab: `
    <path d="M6 18 24 10l18 8-18 8Z" fill="#eef4fa" stroke="#6d8296" stroke-width="2"
          stroke-linejoin="round"/>
    <path d="M6 18v10l18 8V26Z" fill="#c9d8e6" stroke="#6d8296" stroke-width="2"
          stroke-linejoin="round"/>
    <path d="M42 18v10l-18 8V26Z" fill="#aebfd1" stroke="#6d8296" stroke-width="2"
          stroke-linejoin="round"/>`,

  jade: `
    <circle cx="24" cy="24" r="17" fill="#3f9e79" stroke="#1e5c45" stroke-width="2"/>
    <circle cx="24" cy="24" r="6"  fill="#0f2a2f" stroke="#1e5c45" stroke-width="2"/>
    <path d="M13 16a17 17 0 0 1 15-4" stroke="#a7e6cd" stroke-width="2.4" fill="none"
          stroke-linecap="round" opacity=".8"/>
    <circle cx="34" cy="30" r="2" fill="#7fd4b0" opacity=".6"/>`,

  linglingo: `
    <circle cx="24" cy="25" r="12" fill="none" stroke="#3f9e79" stroke-width="5"/>
    <circle cx="24" cy="25" r="12" fill="none" stroke="#1e5c45" stroke-width="1.5"/>
    <path d="M24 13V5M14.5 17 9 10M33.5 17 39 10" stroke="#3f9e79" stroke-width="5"
          stroke-linecap="round"/>
    <path d="M24 13V5M14.5 17 9 10M33.5 17 39 10" stroke="#1e5c45" stroke-width="1.5"
          stroke-linecap="round"/>`,

  drum: `
    <ellipse cx="24" cy="12" rx="16" ry="5.5" fill="#8a7a3a" stroke="#3f3712" stroke-width="2"/>
    <path d="M8 12c0 6 3 9 3 15s-2 8-2 8h30s-2-2-2-8 3-9 3-15" fill="#6f6230"
          stroke="#3f3712" stroke-width="2" stroke-linejoin="round"/>
    <ellipse cx="24" cy="12" rx="10" ry="3.4" fill="#a89a52" opacity=".7"/>
    <path d="M24 8.6l1.3 2.6 2.9.3-2.2 1.9.7 2.8-2.7-1.5-2.7 1.5.7-2.8-2.2-1.9 2.9-.3Z"
          fill="#e8dda2"/>
    <path d="M13 30h22" stroke="#3f3712" stroke-width="1.4" opacity=".6"/>`,

  carnelian: `
    <path d="M6 24c0-4 3-6 7-6h22c4 0 7 2 7 6s-3 6-7 6H13c-4 0-7-2-7-6Z"
          fill="#b8422a" stroke="#6a1f10" stroke-width="2"/>
    <path d="M13 18c-2 3-2 9 0 12M24 18c-2 3-2 9 0 12M35 18c-2 3-2 9 0 12"
          stroke="#6a1f10" stroke-width="1.6" fill="none"/>
    <path d="M9 21c1-1 3-1.6 5-1.6" stroke="#f0a48c" stroke-width="1.8" fill="none"
          stroke-linecap="round"/>
    <path d="M18 24h4M29 24h4" stroke="#f3d3c6" stroke-width="1.4" opacity=".7"/>`,

  mirror: `
    <circle cx="24" cy="24" r="17" fill="#7e8b7a" stroke="#2f3a2c" stroke-width="2"/>
    <circle cx="24" cy="24" r="12.5" fill="none" stroke="#cfd8c9" stroke-width="1.4" opacity=".8"/>
    <circle cx="24" cy="24" r="7" fill="none" stroke="#cfd8c9" stroke-width="1.2" opacity=".7"/>
    <circle cx="24" cy="24" r="3.4" fill="#3d4a39" stroke="#2f3a2c" stroke-width="1.6"/>
    <path d="M24 11v4M24 33v4M11 24h4M33 24h4" stroke="#cfd8c9" stroke-width="1.6" opacity=".65"/>
    <path d="M14 14a17 17 0 0 1 8-4" stroke="#e8f0e2" stroke-width="2" fill="none"
          stroke-linecap="round" opacity=".55"/>`,

  cowrie: `
    <ellipse cx="24" cy="24" rx="11" ry="16" fill="#f2e5cd" stroke="#8a7346" stroke-width="2"/>
    <path d="M24 9c-4 5-4 25 0 30" stroke="#8a7346" stroke-width="2" fill="none"/>
    <path d="M24 12c-2.4 4-2.4 20 0 24" fill="#c9b58a"/>
    <path d="M20 15c1.6 1 1.6 17 0 18M28 15c-1.6 1-1.6 17 0 18" stroke="#a38f60"
          stroke-width="1.3" fill="none"/>
    <ellipse cx="19" cy="18" rx="2.5" ry="4" fill="#fff" opacity=".55"/>`,

  gold: `
    <path d="M24 8c3 0 5 2 8 3s5 0 6 3-2 5-1 8 2 6-1 8-6 0-9 2-4 4-7 3-3-4-6-6-6-2-6-5
             2-4 2-7-1-6 2-7 4 1 7 0 2-2 5-2Z"
          fill="#e6b422" stroke="#8a6208" stroke-width="2" stroke-linejoin="round"/>
    <path d="M18 18c2-2 5-2 7 0" stroke="#fff3bf" stroke-width="2.2" fill="none"
          stroke-linecap="round" opacity=".85"/>
    <circle cx="30" cy="27" r="2" fill="#fff3bf" opacity=".6"/>
    <circle cx="19" cy="30" r="1.4" fill="#fff3bf" opacity=".5"/>`,

  celadon: `
    <path d="M20 7h8v4c6 2 10 8 10 15 0 9-6 15-14 15s-14-6-14-15c0-7 4-13 10-15Z"
          fill="#7fae9b" stroke="#2f5648" stroke-width="2" stroke-linejoin="round"/>
    <path d="M18 5h12v3H18Z" fill="#5d9382" stroke="#2f5648" stroke-width="2"
          stroke-linejoin="round"/>
    <path d="M17 22c4-3 10-3 14 0M16 29c5-3 11-3 16 0" stroke="#cfe6dc" stroke-width="1.5"
          fill="none" opacity=".8"/>
    <path d="M20 14c-3 3-4 7-4 10" stroke="#dff0e8" stroke-width="2" fill="none"
          stroke-linecap="round" opacity=".6"/>`,

  ivory: `
    <path d="M9 38c0-14 8-26 24-30-6 8-8 14-8 19 0 6 3 9 3 13Z"
          fill="#f3ecdc" stroke="#8a7c5c" stroke-width="2" stroke-linejoin="round"/>
    <path d="M14 35c1-11 7-20 17-24" stroke="#cdc0a2" stroke-width="1.6" fill="none"/>
    <path d="M9 38h19" stroke="#8a7c5c" stroke-width="2"/>
    <path d="M31 12c-4 6-6 11-6 15" stroke="#fff" stroke-width="1.6" fill="none" opacity=".8"/>`,

  obsidian: `
    <path d="M24 4 34 22l-4 22-6 2-6-2-4-22Z" fill="#242731" stroke="#0b0d12" stroke-width="2"
          stroke-linejoin="round"/>
    <path d="M24 4v42M24 4 14 22M24 4l10 18M18 30l6-4 6 4M17 38l7-4 7 4"
          stroke="#6d7690" stroke-width="1.4" fill="none" opacity=".9"/>
    <path d="M24 6 32 22l-8-4Z" fill="#4a5266" opacity=".8"/>`,

  greenobsidian: `
    <path d="M24 4 34 22l-4 22-6 2-6-2-4-22Z" fill="#4d6b2e" stroke="#22320f" stroke-width="2"
          stroke-linejoin="round"/>
    <path d="M24 4v42M24 4 14 22M24 4l10 18M18 30l6-4 6 4M17 38l7-4 7 4"
          stroke="#a8c977" stroke-width="1.4" fill="none" opacity=".85"/>
    <path d="M24 6 32 22l-8-4Z" fill="#7d9b4f" opacity=".7"/>`,

  copper: `
    <path d="M8 30c0-8 7-14 16-14s16 6 16 14" fill="none" stroke="#b5651d" stroke-width="6"
          stroke-linecap="round"/>
    <path d="M8 30c0-8 7-14 16-14s16 6 16 14" fill="none" stroke="#5e300a" stroke-width="1.6"
          stroke-linecap="round"/>
    <circle cx="24" cy="34" r="7" fill="#c9772b" stroke="#5e300a" stroke-width="2"/>
    <circle cx="24" cy="34" r="2.6" fill="#5e300a"/>
    <path d="M13 24a14 14 0 0 1 8-5" stroke="#f0b078" stroke-width="2" fill="none"
          stroke-linecap="round" opacity=".8"/>`,

  conch: `
    <path d="M38 12c-3 12-11 22-22 26-6 2-9-3-6-8 6-9 14-16 24-20 3-1 5-1 4 2Z"
          fill="#f0e2cd" stroke="#8a6f4a" stroke-width="2" stroke-linejoin="round"/>
    <path d="M33 15c-2 9-8 17-16 21M28 14c-1 8-6 15-12 19" stroke="#c9ac82" stroke-width="1.5"
          fill="none"/>
    <path d="M16 38c-4 2-8 1-9-2" fill="#e2cfae" stroke="#8a6f4a" stroke-width="2"
          stroke-linejoin="round"/>
    <path d="M36 14c-2 7-6 13-11 18" stroke="#fff" stroke-width="1.6" fill="none" opacity=".7"/>`,

  mica: `
    <path d="M6 28 20 8l22 6-14 20Z" fill="#cdd8dd" stroke="#5b6b72" stroke-width="2"
          stroke-linejoin="round"/>
    <path d="M9 34 23 14l22 6-14 20Z" fill="#e6eef1" stroke="#5b6b72" stroke-width="2"
          stroke-linejoin="round" opacity=".92"/>
    <path d="M12 40 26 20l16 4-13 19Z" fill="#f6fafb" stroke="#5b6b72" stroke-width="2"
          stroke-linejoin="round" opacity=".85"/>
    <path d="M18 24l14 4" stroke="#9db0b8" stroke-width="1.3"/>`,

  galena: `
    <path d="M6 22 16 14l10 8-10 8Z" fill="#8d96a3" stroke="#333a45" stroke-width="2"
          stroke-linejoin="round"/>
    <path d="M16 14v-8l10 8v8Z" fill="#b6bfca" stroke="#333a45" stroke-width="2"
          stroke-linejoin="round"/>
    <path d="M6 22v8l10 8v-8Z" fill="#5f6875" stroke="#333a45" stroke-width="2"
          stroke-linejoin="round"/>
    <path d="M26 30 34 24l8 6-8 6Z" fill="#a3adb9" stroke="#333a45" stroke-width="2"
          stroke-linejoin="round"/>
    <path d="M34 24v-6l8 6v6Z" fill="#c8d1db" stroke="#333a45" stroke-width="2"
          stroke-linejoin="round"/>
    <path d="M19 9l5 4" stroke="#fff" stroke-width="1.6" opacity=".7"/>`,

  spondylus: `
    <path d="M24 12c8 0 14 6 14 13s-6 11-14 11-14-4-14-11 6-13 14-13Z"
          fill="#e8622f" stroke="#7d2a0c" stroke-width="2"/>
    <path d="M24 12v24M17 14l-2 22M31 14l2 22" stroke="#a83a13" stroke-width="1.5" fill="none"/>
    <path d="M24 12V4M14 16 9 9M34 16l5-7M10 26H3M38 26h7M13 34l-5 6M35 34l5 6"
          stroke="#e8622f" stroke-width="3" stroke-linecap="round"/>
    <path d="M24 12V4M14 16 9 9M34 16l5-7M10 26H3M38 26h7M13 34l-5 6M35 34l5 6"
          stroke="#7d2a0c" stroke-width="1.1" stroke-linecap="round"/>`,

  cacao: `
    <path d="M24 5c9 4 13 12 13 20s-5 18-13 18-13-10-13-18S15 9 24 5Z"
          fill="#8c4a1e" stroke="#3f1d07" stroke-width="2" stroke-linejoin="round"/>
    <path d="M24 6v36M17 9c-2 9-2 21 0 30M31 9c2 9 2 21 0 30" stroke="#5d2f10"
          stroke-width="1.8" fill="none"/>
    <path d="M20 10c-2 8-2 20 0 28" stroke="#c88a4e" stroke-width="1.6" fill="none" opacity=".8"/>
    <path d="M24 5c-2-2-5-3-8-2 1 2 3 3 5 3" fill="#4e7a2e" stroke="#25411a" stroke-width="1.5"/>`,

  macaw: `
    <path d="M30 9c-8 0-15 7-15 16 0 8 5 14 11 16l-4 5h13l-3-6c5-3 8-8 8-14 0-9-5-17-10-17Z"
          fill="#d4342a" stroke="#6d1109" stroke-width="2" stroke-linejoin="round"/>
    <path d="M33 22c4 3 6 9 5 16l-6-6Z" fill="#2f6fc4" stroke="#123a70" stroke-width="1.8"
          stroke-linejoin="round"/>
    <path d="M18 20c-3 2-5 6-5 10l6-4Z" fill="#e8c31f" stroke="#7d6606" stroke-width="1.8"
          stroke-linejoin="round"/>
    <path d="M16 14c-4 0-7 2-7 4 0 2 3 3 6 2" fill="#f2f2ef" stroke="#4a4a44" stroke-width="1.8"
          stroke-linejoin="round"/>
    <circle cx="20" cy="13" r="1.8" fill="#1b1b18"/>`,

  lapis: `
    <path d="M9 21 18 9l14-2 8 10-3 16-13 6-13-7Z"
          fill="#27408b" stroke="#101f4a" stroke-width="2" stroke-linejoin="round"/>
    <path d="M18 9l6 12-9 13M24 21l16-4M24 21l3 20" stroke="#4a6fd0" stroke-width="1.4"
          fill="none" opacity=".8"/>
    <circle cx="15.5" cy="17" r="1.5" fill="#e8c65a"/>
    <circle cx="30" cy="13.5" r="1.2" fill="#e8c65a"/>
    <circle cx="29" cy="30" r="1.7" fill="#e8c65a"/>
    <circle cx="19" cy="31" r="1" fill="#f2e6bb" opacity=".85"/>`,

  pillar: `
    <path d="M14 41h20v4H14Z" fill="#c8bda4" stroke="#6f6349" stroke-width="1.8"
          stroke-linejoin="round"/>
    <path d="M21 17h6v24h-6Z" fill="#e6dcc6" stroke="#6f6349" stroke-width="1.8"
          stroke-linejoin="round"/>
    <path d="M23 20v18" stroke="#fff" stroke-width="1.2" opacity=".75"/>
    <path d="M17 17c0-6 3-8 7-8s7 2 7 8Z" fill="#dbd0b6" stroke="#6f6349" stroke-width="1.8"
          stroke-linejoin="round"/>
    <path d="M16 6h16v3H16Z" fill="#e6dcc6" stroke="#6f6349" stroke-width="1.8"
          stroke-linejoin="round"/>
    <path d="M19 6c0-2.2 1.2-3.4 3-3.4.6-1.6 2.2-1.6 2.8 0 1.9 0 3.2 1.2 3.2 3.4Z"
          fill="#b9a67f" stroke="#6f6349" stroke-width="1.3" stroke-linejoin="round"/>`,

  turquoise: `
    <path d="M9 14h13v13H9Z" fill="#3fa9c4" stroke="#14505f" stroke-width="1.8"/>
    <path d="M24 9h13v13H24Z" fill="#63c6da" stroke="#14505f" stroke-width="1.8"/>
    <path d="M24 24h13v13H24Z" fill="#2d8ba6" stroke="#14505f" stroke-width="1.8"/>
    <path d="M9 29h13v10H9Z" fill="#57bcd2" stroke="#14505f" stroke-width="1.8"/>
    <path d="M12 17h5M27 12h5M27 27h6M12 32h6" stroke="#d6f2f8" stroke-width="1.5" opacity=".7"/>`,
};

/** Build an <svg> element for a good. */
function iconSvg(id, cls = 'good-icon') {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 48 48');
  svg.setAttribute('class', cls);
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = ICONS[id] || ICONS.amber;
  return svg;
}
