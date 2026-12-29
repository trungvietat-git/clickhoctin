/**
 * Cấu hình chung - Cổng Lớp học số Tin học 6-12
 * Trường THCS An Thạnh - Phường Hồng Ngự, Đồng Tháp
 */
window.LHS_CONFIG = {
  schoolName: 'Trường THCS An Thạnh',
  location: 'Phường Hồng Ngự, Đồng Tháp',
  defaultGasUrl: 'https://script.google.com/macros/s/AKfycbzSvhPeHAbjw8WssNEAv6RB4Ezf6dV3M1SWTkx89ZolGBKk7uc52dM2K3UjK68RJzoV/exec', // Dán URL Web App Apps Script (.../exec) để cố định cho 40 máy
  defaultPin: '1234',
  portalStorageKey: 'lhs_portal_6_12_config_v1',
  lab: {
    totalSeats: 40,
    rowsPerCol: 10,
    cols: [
      { id: 1, label: 'Dãy 1 (01–10)', start: 1, end: 10 },
      { id: 2, label: 'Dãy 2 (11–20)', start: 11, end: 20 },
      { id: 3, label: 'Dãy 3 (21–30)', start: 21, end: 30 },
      { id: 4, label: 'Dãy 4 (31–40)', start: 31, end: 40 }
    ]
  },
  grades: [
    { key: 'tin06', grade: '6', level: 'thcs', title: 'Tin học 6', file: 'pages/tin06.html', storageKey: 'lhs_tin06_kntt_v1', color: '#ea580c', gradient: 'linear-gradient(135deg,#ea580c,#d97706)', badge: 'THCS • 5 Chủ đề', lessons: 17, tracks: ['core'] },
    { key: 'tin07', grade: '7', level: 'thcs', title: 'Tin học 7', file: 'pages/tin07.html', storageKey: 'lhs_tin07_kntt_v1', color: '#2563eb', gradient: 'linear-gradient(135deg,#1d4ed8,#0284c7)', badge: 'THCS • 5 Chủ đề', lessons: 16, tracks: ['core'] },
    { key: 'tin08', grade: '8', level: 'thcs', title: 'Tin học 8', file: 'pages/tin08.html', storageKey: 'lhs_tin08_kntt_v1', color: '#4f46e5', gradient: 'linear-gradient(135deg,#4338ca,#0891b2)', badge: 'THCS • 4a / 4b', lessons: 20, tracks: ['core', '4a', '4b'] },
    { key: 'tin09', grade: '9', level: 'thcs', title: 'Tin học 9', file: 'pages/tin09.html', storageKey: 'lhs_tin09_kntt_v1', color: '#0d9488', gradient: 'linear-gradient(135deg,#0f766e,#0284c7)', badge: 'THCS • 9a / 9b', lessons: 22, tracks: ['core', '9a', '9b'] },
    { key: 'tin10', grade: '10', level: 'thpt', title: 'Tin học 10', file: 'pages/tin10.html', storageKey: 'lhs_tin10_kntt_v1', color: '#7c3aed', gradient: 'linear-gradient(135deg,#6d28d9,#4f46e5)', badge: 'THPT • CS / ICT', lessons: 32, tracks: ['core', 'cs', 'ict'] },
    { key: 'tin11', grade: '11', level: 'thpt', title: 'Tin học 11', file: 'pages/tin11.html', storageKey: 'lhs_tin11_kntt_v1', color: '#059669', gradient: 'linear-gradient(135deg,#047857,#0d9488)', badge: 'THPT • CS / ICT', lessons: 34, tracks: ['core', 'cs', 'ict'] },
    { key: 'tin12', grade: '12', level: 'thpt', title: 'Tin học 12', file: 'pages/tin12.html', storageKey: 'lhs_tin12_kntt_v1', color: '#be123c', gradient: 'linear-gradient(135deg,#be123c,#e11d48)', badge: 'THPT • CS / ICT', lessons: 33, tracks: ['core', 'cs', 'ict'] }
  ]
};
