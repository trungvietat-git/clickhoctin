const TEACHER_PIN = '1234';
const SHEET_DASH = 'Dashboard_Truong';
const SHEET_STUDENTS = 'TongHop_HocSinh';
const SHEET_EXAMS = 'LichSu_KiemTra';
const SHEET_ERRORS = 'SoTay_LoiSai';
const SHEET_LOG = 'NhatKy_DongBo';
const SHEET_MEDIA = 'Media_BaiHoc';
const SHEET_WS_BANK = 'Kho_PhieuHocTap';
const SHEET_WS_RES = 'KetQua_PhieuHocTap';

function setupSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const defs = [
    [SHEET_STUDENTS, ['KhoaHocSinh','Khoi','Lop','SoMay','HoTen','Truong','SoBaiHoanThanh','TongSoBai','TiLeHoanThanh','SoBaiKiemTra','DiemTB','DiemGanNhat','TenDeGanNhat','SoLoiTon','SoLoiDaSua','SoMoPhong','FlashcardDaThuoc','EXP','ChuoiNgay','CapNhatLuc'], '#0f172a'],
    [SHEET_EXAMS, ['KhoaDuyNhat','Khoi','Lop','SoMay','HoTen','MaDe','TenDeKiemTra','NgayLamBai','SoCauDung','TongSoCau','Diem','ThoiGianGiay','DongBoLuc'], '#1e40af'],
    [SHEET_ERRORS, ['KhoaLoi','Khoi','Lop','SoMay','HoTen','MaCauHoi','ChuDe','BaiHoc','SoLanSai','TrangThai','LuaChonSaiGanNhat','GhiChuMeoNho','NgayCapNhat'], '#991b1b'],
    [SHEET_LOG, ['ThoiGian','Khoi','Lop','SoMay','HoTen','SuKien','SoDeMoi','TrangThai'], '#0f766e'],
    [SHEET_MEDIA, ['KhoaMedia','GradeKey','LessonId','SectionId','Type','SrcOrUrl','Caption','CapNhatLuc'], '#4f46e5'],
    [SHEET_WS_BANK, ['MaPhieu','Khoi','BaiHoc','TieuDe','CheDo','ThoiGianPhut','TongDiem','JsonPhieu','CapNhatLuc'], '#0d9488'],
    [SHEET_WS_RES, ['KhoaNop','MaPhieu','TieuDePhieu','Khoi','Lop','Nhom','SoMay','HoTen','DiemTuDong','TongDiem','SoCauDaLam','TongCau','TuLuanTomTat','ChiTietJson','NopLuc'], '#b45309']
  ];
  defs.forEach(([name, hdr, bg]) => {
    let sh = ss.getSheetByName(name) || ss.insertSheet(name);
    if (sh.getLastRow() === 0) {
      sh.appendRow(hdr);
      sh.getRange(1,1,1,hdr.length).setBackground(bg).setFontColor('#fff').setFontWeight('bold');
      sh.setFrozenRows(1);
    }
  });
  let shDash = ss.getSheetByName(SHEET_DASH) || ss.insertSheet(SHEET_DASH);
  if (shDash.getLastRow() === 0) {
    shDash.getRange('A1:I1').merge().setValue('BẢNG TỔNG HỢP LỚP HỌC SỐ TIN HỌC 6-12 - TRƯỜNG THCS AN THẠNH');
    shDash.appendRow(['Chỉ tiêu','Tin 6','Tin 7','Tin 8','Tin 9','Tin 10','Tin 11','Tin 12','Toàn trường']);
    const gs = ['6','7','8','9','10','11','12'];
    [
      ['Số HS đồng bộ', g => '=COUNTIF(TongHop_HocSinh!B2:B,"'+g+'")', '=SUM(B4:H4)'],
      ['Tổng lượt KT', g => '=COUNTIF(LichSu_KiemTra!B2:B,"'+g+'")', '=SUM(B5:H5)'],
      ['Điểm TB KT', g => '=IFERROR(AVERAGEIF(LichSu_KiemTra!B2:B,"'+g+'",LichSu_KiemTra!K2:K),0)', '=IFERROR(AVERAGE(LichSu_KiemTra!K2:K),0)'],
      ['Phiếu HT đã nộp', g => '=COUNTIF(KetQua_PhieuHocTap!D2:D,"'+g+'")', '=SUM(B7:H7)']
    ].forEach((d,i) => shDash.getRange(4+i,1,1,9).setValues([[d[0]].concat(gs.map(d[1])).concat([d[2]])]));
  }
}

function doGet(e) {
  const p = (e && e.parameter) || {}; const action = p.action || 'ping';
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (action === 'ping') return out_({ ok: true, school: 'Trường THCS An Thạnh', time: now_() });
  if (action === 'dashboard') {
    if (String(p.pin||'') !== TEACHER_PIN) return out_({ ok: false, error: 'Sai PIN' });
    setupSheets();
    return out_({ ok: true, updatedAt: now_(), students: rows_(ss.getSheetByName(SHEET_STUDENTS)), recentExams: rows_(ss.getSheetByName(SHEET_EXAMS)).slice(-200).reverse() });
  }
  if (action === 'worksheet') {
    setupSheets();
    const list = rows_(ss.getSheetByName(SHEET_WS_BANK));
    if (!p.id) return out_({ ok: true, worksheets: list.map(r=>({id:r.MaPhieu,title:r.TieuDe})) });
    const found = list.find(r=>String(r.MaPhieu)===String(p.id));
    return found ? out_({ ok: true, worksheet: JSON.parse(found.JsonPhieu||'{}') }) : out_({ ok: false, error: 'Không thấy phiếu' });
  }
  if (action === 'ws_results') {
    if (String(p.pin||'') !== TEACHER_PIN) return out_({ ok: false, error: 'Sai PIN' });
    let r = rows_(ss.getSheetByName(SHEET_WS_RES));
    if (p.id) r = r.filter(x=>String(x.MaPhieu)===String(p.id));
    return out_({ ok: true, results: r.reverse() });
  }
  return out_({ ok: false, error: 'Action?' });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000); setupSheets();
    const body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const ss = SpreadsheetApp.getActiveSpreadsheet(); const ts = now_();
    if (body.action === 'save_worksheet') {
      if (String(body.pin||'') !== TEACHER_PIN) return out_({ ok: false, error: 'Sai PIN' });
      const ws = body.worksheet || {}; const sh = ss.getSheetByName(SHEET_WS_BANK);
      sh.appendRow([ws.id, ws.grade||'', ws.lesson||'', ws.title||'', ws.mode||'individual', ws.durationMin||15, ws.totalPoints||10, JSON.stringify(ws), ts]);
      return out_({ ok: true, message: 'Đã lưu phiếu ' + ws.id });
    }
    if (body.action === 'submit_worksheet') {
      const s = body.submission || {}; const sh = ss.getSheetByName(SHEET_WS_RES);
      const key = [s.worksheetId, s.cls, s.group, s.machine||'00', s.name].join('|');
      sh.appendRow([key, s.worksheetId, s.worksheetTitle||'', s.grade||'', s.cls||'', s.group||'', s.machine||'', s.name||'', s.autoScore||0, s.totalPoints||10, s.answeredCount||0, s.totalBlocks||0, s.essaySummary||'', JSON.stringify(s.answers||{}), ts]);
      return out_({ ok: true, message: 'Đã nộp phiếu học tập!' });
    }
    const shStu = ss.getSheetByName(SHEET_STUDENTS), shEx = ss.getSheetByName(SHEET_EXAMS), shLog = ss.getSheetByName(SHEET_LOG);
    const items = body.grades || [];
    items.forEach(g => {
      const p = g.profile || {};
      const key = [g.grade, p.cls||'', p.machine||'00', p.name||''].join('|');
      const ex = g.examHistory || [];
      const avg = ex.length ? (ex.reduce((a,x)=>a+(+x.score||0),0)/ex.length).toFixed(1) : '';
      shStu.appendRow([key, g.grade, p.cls||'', p.machine||'', p.name||'', p.school||'', g.completedCount||0, g.totalLessons||20, 0, ex.length, avg, ex[0]?ex[0].score:'', ex[0]?ex[0].title:'', (g.errorBook||[]).length, 0, g.simCount||0, g.flashCount||0, g.exp||0, g.streak||1, ts]);
      ex.forEach(x => shEx.appendRow([key+'|'+x.id, g.grade, p.cls||'', p.machine||'', p.name||'', x.id, x.title, x.date, x.correct, x.total, x.score, x.timeUsedSec||0, ts]));
      shLog.appendRow([ts, g.grade, p.cls||'', p.machine||'', p.name||'', 'sync', ex.length, 'OK']);
    });
    return out_({ ok: true, syncedAt: ts, message: 'Đã đồng bộ ' + items.length + ' khối!' });
  } finally { try { lock.releaseLock(); } catch(e){} }
}
function rows_(sh) { if(!sh||sh.getLastRow()<=1) return []; const d=sh.getDataRange().getValues(), h=d[0]; return d.slice(1).map(r=>{const o={}; h.forEach((k,i)=>o[k]=r[i]); return o;}); }
function now_() { return Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy HH:mm:ss'); }
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
