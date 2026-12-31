// Pixel art for the setup steps and Hermes connection methods.
const art = {
  terminal: [
    ['#4570c4', 'M2 3h20v14H2zM8 19h8v2H8z'],
    ['#9dbdff', 'M3 2h18v2H3zM2 4h2v11H2zM7 20h10v1H7z'],
    ['#15213e', 'M5 5h14v9H5z'],
    ['#7af9cf', 'M7 7h2v1h1v1h1v1h-1v1H9v1H7v-1h1v-1h1V9H8V8H7zm5 4h4v1h-4zM17 15h2v1h-2z']
  ],
  tools: [
    ['#ad5d29', 'M2 9h20v11H2zM7 5h10v4h-2V7H9v2H7z'],
    ['#f5a23e', 'M2 9h20v5H2zM3 15h18v4H3z'],
    ['#ffda73', 'M2 8h20v2H2zM7 4h10v2H7zM2 10h2v3H2zM4 15h2v3H4z'],
    ['#422b41', 'M2 13h20v2H2zM9 12h6v5H9z'],
    ['#ffe39b', 'M10 12h4v4h-4z']
  ],
  save: [
    ['#299f93', 'M3 3h16v2h2v16H3z'],
    ['#7eefd1', 'M3 3h16v2H5v15H3z'],
    ['#122b45', 'M7 3h10v7H7zM6 13h12v8H6z'],
    ['#bcece7', 'M13 4h2v4h-2zM7 14h10v7H7z'],
    ['#579caf', 'M9 16h6v1H9zM9 18h5v1H9z']
  ],
  chip: [
    ['#6286e6', 'M4 4h16v16H4zM1 7h22v2H1zm0 4h22v2H1zm0 4h22v2H1zM7 1h2v22H7zM11 1h2v22h-2zM15 1h2v22h-2z'],
    ['#2d4362', 'M6 6h12v12H6z'],
    ['#90c9fc', 'M7 7h10v10H7z'],
    ['#ccedff', 'M7 7h10v2H9v8H7z']
  ],
  play: [
    ['#8274e0', 'M4 5h16v2h2v11h-2v2h-4v-2h-2v-2h-4v2H8v2H4v-2H2V7h2z'],
    ['#c1bbff', 'M4 5h16v2H4zM2 7h2v9H2z'],
    ['#282743', 'M6 8h2v2h2v2H8v2H6v-2H4v-2h2z'],
    ['#fff5c4', 'M17 8h3v3h-3zM14 11h3v3h-3z']
  ],
  account: [
    ['#101735', 'M4 0h6v1h-6zM3 1h1v1h-1zM10 1h1v1h-1zM2 2h1v1h-1zM11 2h1v1h-1zM2 3h1v1h-1zM11 3h1v1h-1zM2 4h1v1h-1zM11 4h1v1h-1zM2 5h1v1h-1zM11 5h1v1h-1zM2 6h1v1h-1zM11 6h1v1h-1zM3 7h1v1h-1zM10 7h1v1h-1zM4 8h6v1h-6zM2 9h3v1h-3zM9 9h3v1h-3zM1 10h1v1h-1zM12 10h1v1h-1zM0 11h1v1h-1zM13 11h1v1h-1zM0 12h1v1h-1zM13 12h1v1h-1zM0 13h1v1h-1zM13 13h1v1h-1zM0 14h14v1h-14z'],
    ['#6d95ff', 'M4 2h6v1h-6zM4 3h6v1h-6zM4 4h1v1h-1zM9 4h1v1h-1zM4 5h1v1h-1zM9 5h1v1h-1zM4 6h6v1h-6zM2 11h3v1h-3zM9 11h3v1h-3zM2 12h4v1h-4zM8 12h4v1h-4zM2 13h10v1h-10z'],
    ['#9bcaff', 'M6 7h3v1h-3zM5 9h4v1h-4zM5 10h4v1h-4zM5 11h4v1h-4zM6 12h2v1h-2z'],
    ['#3755bc', 'M5 4h4v1h-4zM5 5h4v1h-4zM12 12h1v1h-1zM12 13h1v1h-1z'],
    ['#c7dcff', 'M4 1h6v1h-6zM3 2h1v1h-1zM10 2h1v1h-1zM3 3h1v1h-1zM10 3h1v1h-1zM3 4h1v1h-1zM10 4h1v1h-1zM3 5h1v1h-1zM10 5h1v1h-1zM3 6h1v1h-1zM10 6h1v1h-1zM4 7h2v1h-2zM9 7h1v1h-1zM2 10h3v1h-3zM9 10h3v1h-3zM1 11h1v1h-1zM12 11h1v1h-1zM1 12h1v1h-1zM1 13h1v1h-1z']
  ],
  key: [
    ['#101735', 'M5 0h5v1h-5zM4 1h1v1h-1zM10 1h1v1h-1zM3 2h1v1h-1zM11 2h1v1h-1zM3 3h1v1h-1zM6 3h3v1h-3zM11 3h1v1h-1zM3 4h1v1h-1zM6 4h1v1h-1zM8 4h1v1h-1zM11 4h1v1h-1zM3 5h1v1h-1zM6 5h3v1h-3zM11 5h1v1h-1zM3 6h1v1h-1zM11 6h1v1h-1zM4 7h1v1h-1zM10 7h1v1h-1zM3 8h1v1h-1zM5 8h5v1h-5zM2 9h1v1h-1zM5 9h1v1h-1zM1 10h1v1h-1zM5 10h2v1h-2zM0 11h1v1h-1zM6 11h1v1h-1zM0 12h1v1h-1zM4 12h2v1h-2zM0 13h1v1h-1zM4 13h1v1h-1zM1 14h3v1h-3z'],
    ['#ffcf58', 'M5 2h4v1h-4zM5 3h1v1h-1zM9 3h1v1h-1zM5 4h1v1h-1zM9 4h1v1h-1zM5 5h1v1h-1zM9 5h1v1h-1zM6 6h4v1h-4zM4 8h1v1h-1zM3 9h1v1h-1zM2 10h2v1h-2zM2 11h2v1h-2zM2 12h2v1h-2z'],
    ['#ffe19e', ''],
    ['#ce8124', 'M9 2h2v1h-2zM10 3h1v1h-1zM10 4h1v1h-1zM4 5h1v1h-1zM10 5h1v1h-1zM4 6h2v1h-2zM10 6h1v1h-1zM5 7h5v1h-5zM4 9h1v1h-1zM4 10h1v1h-1zM4 11h2v1h-2zM1 13h3v1h-3z'],
    ['#fff1b5', 'M5 1h5v1h-5zM4 2h1v1h-1zM4 3h1v1h-1zM4 4h1v1h-1zM1 11h1v1h-1zM1 12h1v1h-1z']
  ],
  server: [
    ['#101735', 'M1 1h14v1h-14zM0 2h1v1h-1zM15 2h1v1h-1zM0 3h1v1h-1zM15 3h1v1h-1zM0 4h1v1h-1zM3 4h8v1h-8zM15 4h1v1h-1zM0 5h1v1h-1zM15 5h1v1h-1zM0 6h1v1h-1zM15 6h1v1h-1zM1 7h14v1h-14zM1 8h14v1h-14zM0 9h1v1h-1zM15 9h1v1h-1zM0 10h1v1h-1zM15 10h1v1h-1zM0 11h1v1h-1zM3 11h8v1h-8zM15 11h1v1h-1zM0 12h1v1h-1zM15 12h1v1h-1zM0 13h1v1h-1zM15 13h1v1h-1zM1 14h14v1h-14z'],
    ['#56c8ac', 'M2 3h12v1h-12zM2 4h1v1h-1zM11 4h2v1h-2zM2 5h12v1h-12zM2 10h12v1h-12zM2 11h1v1h-1zM11 11h2v1h-2zM2 12h12v1h-12z'],
    ['#ffdb65', 'M13 4h1v1h-1zM13 11h1v1h-1z'],
    ['#248879', 'M14 3h1v1h-1zM14 4h1v1h-1zM14 5h1v1h-1zM1 6h14v1h-14zM14 10h1v1h-1zM14 11h1v1h-1zM14 12h1v1h-1zM1 13h14v1h-14z'],
    ['#adfce4', 'M1 2h14v1h-14zM1 3h1v1h-1zM1 4h1v1h-1zM1 5h1v1h-1zM1 9h14v1h-14zM1 10h1v1h-1zM1 11h1v1h-1zM1 12h1v1h-1z']
  ]
}

export function SetupIcon({ name }) {
  const small = ['account', 'key', 'server'].includes(name)
  return <svg viewBox={small ? '0 0 16 16' : '0 0 24 24'} className="cs-fr-icon" shapeRendering="crispEdges" aria-hidden="true">
    {art[name].map(([fill, d]) => <path fill={fill} d={d} key={fill} />)}
  </svg>
}
