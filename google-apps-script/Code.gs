/**
 * =========================================================================
 * LAYANAN KECAMATAN PULUNG - BACKEND GOOGLE APPS SCRIPT (GAS)
 * Versi: 2.0.0 (Terhubung Penuh ke Vercel /api/gas, Spreadsheet & Drive)
 * Kabupaten Ponorogo, Jawa Timur
 * =========================================================================
 */

var SHEET_NAMES = {
  USERS: 'users',
  DESA: 'desa',
  WARGA: 'warga',
  LAYANAN: 'layanan',
  PENGAJUAN: 'pengajuan',
  BERKAS: 'berkas',
  LOGS: 'logs',
  SETTINGS: 'settings'
};

var DRIVE_ROOT_NAME = 'LayananKecamatan_Pulung';

/**
 * 1. FUNGSI SETUP(): Jalankan 1x saat instalasi awal di Apps Script Editor
 */
function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();

  // Sheet USERS
  var sheetUsers = getOrCreateSheet(ss, SHEET_NAMES.USERS);
  if (sheetUsers.getLastRow() === 0) {
    sheetUsers.appendRow(['id', 'nama', 'username', 'password_hash', 'salt', 'role', 'desa_id', 'desa_nama', 'aktif', 'wajib_ganti_password']);
    var salt = Utilities.getUuid();
    var hash = hashPassword('admin123', salt);
    sheetUsers.appendRow(['usr-admin', 'Admin Kecamatan Pulung', 'admin', hash, salt, 'admin', '', '', true, false]);
  }

  // Sheet DESA (18 Desa se-Kecamatan Pulung)
  var sheetDesa = getOrCreateSheet(ss, SHEET_NAMES.DESA);
  if (sheetDesa.getLastRow() === 0) {
    sheetDesa.appendRow(['id', 'nama', 'kode_pos', 'alamat_kantor']);
    var desaPulung = [
      ['desa-01', 'Pulung', '63492', 'Jl. Raya Pulung No. 12'],
      ['desa-02', 'Banaran', '63492', 'Jl. Desa Banaran No. 05'],
      ['desa-03', 'Bedrug', '63492', 'Jl. Balai Desa Bedrug'],
      ['desa-04', 'Bekiring', '63492', 'Jl. Raya Bekiring'],
      ['desa-05', 'Karangpatihan', '63492', 'Jl. Desa Karangpatihan No. 03'],
      ['desa-06', 'Kesugihan', '63492', 'Jl. Balai Desa Kesugihan'],
      ['desa-07', 'Munggung', '63492', 'Jl. Desa Munggung'],
      ['desa-08', 'Patik', '63492', 'Jl. Balai Desa Patik'],
      ['desa-09', 'Plunturan', '63492', 'Jl. Reyog Budaya Plunturan'],
      ['desa-10', 'Pomahan', '63492', 'Jl. Balai Desa Pomahan'],
      ['desa-11', 'Serag', '63492', 'Jl. Desa Serag'],
      ['desa-12', 'Sidoharjo', '63492', 'Jl. Balai Desa Sidoharjo'],
      ['desa-13', 'Singgahan', '63492', 'Jl. Air Terjun Singgahan'],
      ['desa-14', 'Turlan', '63492', 'Jl. Balai Desa Turlan'],
      ['desa-15', 'Wagir Kidul', '63492', 'Jl. Raya Wagir Kidul'],
      ['desa-16', 'Wayang', '63492', 'Jl. Balai Desa Wayang'],
      ['desa-17', 'Wotan', '63492', 'Jl. Desa Wotan'],
      ['desa-18', 'Wates', '63492', 'Jl. Lingkar Wates Pulung']
    ];
    desaPulung.forEach(function(row) { sheetDesa.appendRow(row); });
  }

  // Sheet WARGA (Format kolom NIK & Tgl Lahir sebagai Text '@' agar 16 digit tidak rusak)
  var sheetWarga = getOrCreateSheet(ss, SHEET_NAMES.WARGA);
  if (sheetWarga.getLastRow() === 0) {
    sheetWarga.appendRow(['nik', 'nama', 'tgl_lahir', 'no_hp', 'alamat', 'desa_id', 'desa_nama', 'terverifikasi', 'dibuat_oleh', 'dibuat_pada']);
    sheetWarga.getRange('A:D').setNumberFormat('@');
  }

  // Sheet LAYANAN (5 Jenis Layanan Resmi)
  var sheetLayanan = getOrCreateSheet(ss, SHEET_NAMES.LAYANAN);
  if (sheetLayanan.getLastRow() === 0) {
    sheetLayanan.appendRow(['id', 'kategori', 'nama', 'deskripsi', 'persyaratan_json', 'estimasi_hari', 'aktif', 'kode_surat_prefix']);
    var layananSeed = [
      ['layanan-01', 'Administrasi Kependudukan', 'Kartu Keluarga', 'Pengajuan pembuatan Kartu Keluarga (KK) baru, pembaruan data anggota keluarga, atau cetak ulang KK.', JSON.stringify([{id:'p1',nama:'Foto Kartu Keluarga (KK) Asli / Lama',wajib:true},{id:'p2',nama:'Foto KTP-el Pemohon / Kepala Keluarga',wajib:false,deskripsi:'Tidak wajib dilampirkan.'},{id:'p3',nama:'Surat Pengantar dari Desa',wajib:true},{id:'p4',nama:'Dokumen Pendukung Perubahan (Buku Nikah/Akta/Ijazah)',wajib:false}]), 1, true, '470'],
      ['layanan-02', 'Pencatatan Sipil', 'Akta Kelahiran', 'Pengajuan penerbitan Kutipan Akta Kelahiran baru bagi warga wilayah Kecamatan Pulung.', JSON.stringify([{id:'p1',nama:'Surat Keterangan Lahir dari Bidan / Puskesmas / RS',wajib:true},{id:'p2',nama:'Foto Kartu Keluarga (KK)',wajib:true,deskripsi:'Berkas KK disendirikan (tidak digabung dengan KTP).'},{id:'p3',nama:'Foto KTP Kedua Orang Tua',wajib:false,deskripsi:'Tidak wajib; diunggah terpisah dari berkas KK.'},{id:'p4',nama:'Foto Buku Nikah / Akta Perkawinan Orang Tua',wajib:true},{id:'p5',nama:'Formulir F-2.01',wajib:true,deskripsi:'Disendirikan (tidak digabung dengan pengantar desa).'},{id:'p6',nama:'Surat Pengantar dari Desa',wajib:true,deskripsi:'Disendirikan (tidak digabung dengan Formulir F-2.01).'}]), 2, true, '474.1'],
      ['layanan-03', 'Pencatatan Sipil', 'Akta Kematian', 'Pengajuan penerbitan Kutipan Akta Kematian dan pembaruan status Kartu Keluarga.', JSON.stringify([{id:'p1',nama:'Surat Keterangan Kematian dari Desa',wajib:true},{id:'p2',nama:'Surat Keterangan Kematian dari RS / Dokter / Paramedis',wajib:false,deskripsi:'Wajib dilampirkan untuk kondisi meninggal di Rumah Sakit / fasilitas kesehatan.'},{id:'p3',nama:'Foto Kartu Keluarga (KK)',wajib:true,deskripsi:'Berkas KK dipisah; tidak menggunakan KTP orang yang meninggal.'},{id:'p4',nama:'Foto KTP Pelapor / Ahli Waris',wajib:false,deskripsi:'KTP pelapor tidak wajib.'},{id:'p5',nama:'Formulir F-2.01 dari Balai Desa',wajib:true}]), 2, true, '474.3'],
      ['layanan-04', 'Perpindahan Penduduk', 'Pindah Antar Desa/Kecamatan', 'Pengurusan Surat Keterangan Pindah Warga Negara Indonesia (SKPWNI) keluar antar desa/kecamatan atau pecah KK.', JSON.stringify([{id:'p1',nama:'Foto Kartu Keluarga (KK) Asli',wajib:true},{id:'p2',nama:'Foto KTP-el Pemohon yang Pindah',wajib:false,deskripsi:'KTP tidak wajib dilampirkan.'},{id:'p3',nama:'Formulir F-1.03 (Pindah WNI)',wajib:true,deskripsi:'Dipisah dari pengantar desa. Tidak diperlukan untuk pecah KK dengan alamat yang sama.'},{id:'p4',nama:'Surat Pengantar Pindah dari Desa Asal',wajib:true,deskripsi:'Dipisah dari Formulir F-1.03. Tidak diperlukan untuk pecah KK dengan alamat yang sama.'}]), 1, true, '475'],
      ['layanan-05', 'Perpindahan Penduduk', 'Pindah Datang antar Desa/Kecamatan', 'Pengurusan lapor datang dan penerbitan Kartu Keluarga baru bagi penduduk pindah masuk antar desa/kecamatan.', JSON.stringify([{id:'p1',nama:'Surat Keterangan Pindah (SKPWNI) dari Daerah Asal',wajib:true},{id:'p2',nama:'Foto Kartu Keluarga (KK) Pemohon / Tujuan',wajib:true,deskripsi:'Berkas KK dipisahkan dari KTP.'},{id:'p3',nama:'Foto KTP-el Pemohon',wajib:false,deskripsi:'KTP tidak wajib dan dipisahkan dari berkas KK.'},{id:'p4',nama:'Surat Pengantar Pindah Datang dari Desa Tujuan',wajib:true}]), 1, true, '475.1']
    ];
    layananSeed.forEach(function(row) { sheetLayanan.appendRow(row); });
  }

  // Sheet PENGAJUAN
  var sheetPengajuan = getOrCreateSheet(ss, SHEET_NAMES.PENGAJUAN);
  if (sheetPengajuan.getLastRow() === 0) {
    sheetPengajuan.appendRow(['kode', 'layanan_id', 'layanan_nama', 'kategori_layanan', 'nik', 'nama_warga', 'desa_id', 'desa_nama', 'jalur', 'diajukan_oleh', 'status', 'catatan', 'nomor_surat', 'tanggal_terbit', 'nama_pejabat', 'nip_pejabat', 'keperluan', 'berkas_json', 'riwayat_json', 'dibuat_pada', 'diubah_pada']);
    sheetPengajuan.getRange('E:E').setNumberFormat('@');
  }

  // Sheet BERKAS
  var sheetBerkas = getOrCreateSheet(ss, SHEET_NAMES.BERKAS);
  if (sheetBerkas.getLastRow() === 0) {
    sheetBerkas.appendRow(['id', 'kode_pengajuan', 'persyaratan_id', 'nama_dokumen', 'file_name', 'file_size', 'drive_file_id', 'diunggah_pada']);
  }

  // Sheet LOGS
  var sheetLogs = getOrCreateSheet(ss, SHEET_NAMES.LOGS);
  if (sheetLogs.getLastRow() === 0) {
    sheetLogs.appendRow(['id', 'waktu', 'pengguna', 'peran', 'aksi', 'detail']);
  }

  // Sheet SETTINGS
  var sheetSettings = getOrCreateSheet(ss, SHEET_NAMES.SETTINGS);
  if (sheetSettings.getLastRow() === 0) {
    sheetSettings.appendRow(['key', 'value_json']);
  }

  // Folder Google Drive Privat
  var rootFolders = DriveApp.getFoldersByName(DRIVE_ROOT_NAME);
  var mainFolder = rootFolders.hasNext() ? rootFolders.next() : DriveApp.createFolder(DRIVE_ROOT_NAME);
  getOrCreateSubFolder(mainFolder, 'berkas_warga');
  getOrCreateSubFolder(mainFolder, 'hasil_surat_pdf');
  getOrCreateSubFolder(mainFolder, 'template_docs');

  Logger.log('Setup database Spreadsheet & folder Drive Kecamatan Pulung selesai!');
}

/**
 * 2. REST API ENDPOINT: doPost(e)
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var req = JSON.parse(e.postData.contents || '{}');
    var action = req.action;
    var payload = req.payload || {};

    var secretKey = PropertiesService.getScriptProperties().getProperty('API_KEY');
    if (secretKey && req.api_key !== secretKey) {
      return createJsonResponse({ success: false, error: 'Akses ditolak: API_KEY tidak valid.' });
    }

    var result = { success: false, error: 'Action tidak dikenal: ' + action };
    if (action === 'ping') result = { success: true, message: 'GAS Kecamatan Pulung Aktif' };
    else if (action === 'sync_all') result = handleSyncAll();
    else if (action === 'track_kode') result = handleTrackKode(payload.kode);
    else if (action === 'login_warga') result = handleLoginWarga(payload);
    else if (action === 'login_petugas') result = handleLoginPetugas(payload);
    else if (action === 'upload_berkas') result = handleUploadBerkas(payload);
    else if (action === 'get_file') result = handleGetFile(payload.fileId);
    else if (action === 'save_pengajuan') result = handleSavePengajuan(payload);
    else if (action === 'delete_pengajuan') result = handleDeletePengajuan(payload.kode);
    else if (action === 'clear_all_pengajuan') result = handleClearAllPengajuan();
    else if (action === 'save_warga') result = handleSaveWarga(payload.warga);
    else if (action === 'save_user') result = handleSaveUser(payload);
    else if (action === 'save_layanan') result = handleSaveLayanan(payload.layananList);
    else if (action === 'save_settings') result = handleSaveSettings(payload.settings);
    else if (action === 'add_log') result = handleAddLog(payload.log);

    return createJsonResponse(result);
  } catch (err) {
    return createJsonResponse({ success: false, error: err.message });
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  var kode = e && e.parameter ? e.parameter.kode : '';
  if (!kode) {
    return createJsonResponse({ success: true, status: 'ready', message: 'API Layanan Kecamatan Pulung Aktif' });
  }
  return createJsonResponse(handleTrackKode(kode));
}

// ================= HANDLERS CRUD SPREADSHEET & DRIVE =================

function handleSyncAll() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  return {
    success: true,
    data: {
      desa: readDesaList(ss),
      layanan: readLayananList(ss),
      pengajuan: readPengajuanList(ss),
      warga: readWargaList(ss),
      users: readPublicUsersList(ss),
      logs: readLogsList(ss),
      settings: readSettingsObj(ss)
    }
  };
}

function handleTrackKode(kode) {
  var clean = String(kode || '').trim().toUpperCase();
  if (!clean) return { success: false, error: 'Kode kosong' };
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var list = readPengajuanList(ss);
  for (var i = 0; i < list.length; i++) {
    if (String(list[i].kode).toUpperCase() === clean || String(list[i].nomorSurat || '').toUpperCase() === clean) {
      return { success: true, pengajuan: list[i], settings: readSettingsObj(ss) };
    }
  }
  return { success: false, error: 'Pengajuan tidak ditemukan' };
}

function handleLoginWarga(payload) {
  var nik = String(payload.nik || '').trim();
  var tglLahir = String(payload.tgl_lahir || '').trim();
  if (nik.length !== 16) return { success: false, error: 'NIK wajib 16 angka.' };

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = getOrCreateSheet(ss, SHEET_NAMES.WARGA);
  var rows = sheet.getDataRange().getValues();

  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][0]).trim() === nik) {
      var storedDob = formatSheetDate(rows[i][2]);
      if (storedDob === tglLahir) {
        return { success: true, warga: rowToWarga(rows[i]) };
      }
      return { success: false, error: 'Data tidak cocok. Periksa kembali NIK atau tanggal lahir Anda.' };
    }
  }

  if (payload.nama && payload.alamat) {
    var nowIso = new Date().toISOString();
    var newRow = [nik, String(payload.nama).trim(), tglLahir, String(payload.no_hp || ''), String(payload.alamat).trim(), String(payload.desa_id || 'desa-01'), String(payload.desa_nama || 'Pulung'), false, 'mandiri', nowIso];
    sheet.appendRow(newRow);
    sheet.getRange(sheet.getLastRow(), 1, 1, 4).setNumberFormat('@');
    return { success: true, warga: rowToWarga(newRow) };
  }

  return { success: false, is_new: true, message: 'NIK baru pertama kali terdeteksi.' };
}

function handleLoginPetugas(payload) {
  var uname = String(payload.username || '').trim().toLowerCase();
  var pass = String(payload.password || '').trim();
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = getOrCreateSheet(ss, SHEET_NAMES.USERS);
  var rows = sheet.getDataRange().getValues();
  var settings = readSettingsObj(ss);

  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][2]).trim().toLowerCase() === uname && rows[i][8] === true) {
      var role = String(rows[i][5]);
      var salt = String(rows[i][4] || '');
      var storedHash = String(rows[i][3] || '');
      var matched = (hashPassword(pass, salt) === storedHash);
      if (!matched && role === 'admin' && settings && settings.passwordAdmin && pass === settings.passwordAdmin) {
        matched = true;
      }
      if (matched) {
        return {
          success: true,
          user: {
            id: String(rows[i][0]),
            nama: String(rows[i][1]),
            username: String(rows[i][2]),
            role: role,
            desaId: String(rows[i][6] || ''),
            desaNama: String(rows[i][7] || ''),
            aktif: true,
            wajibGantiPassword: Boolean(rows[i][9])
          }
        };
      }
    }
  }
  return { success: false, error: 'Username atau password salah. Silakan coba kembali.' };
}

function handleUploadBerkas(payload) {
  var base64 = String(payload.base64Data || '');
  var mimeType = String(payload.mimeType || 'image/jpeg');
  var fileName = String(payload.fileName || ('berkas_' + Date.now() + '.jpg'));
  var kode = String(payload.kodePengajuan || 'BERKAS');
  if (!base64) return { success: false, error: 'File kosong' };

  var bytes = Utilities.base64Decode(base64);
  var blob = Utilities.newBlob(bytes, mimeType, kode + '_' + fileName);
  var root = getOrCreateRootFolder();
  var folder = getOrCreateSubFolder(root, 'berkas_warga');
  var file = folder.createFile(blob);

  return {
    success: true,
    driveFileId: file.getId(),
    fileUrl: '/api/gas?fileId=' + encodeURIComponent(file.getId())
  };
}

function handleGetFile(fileId) {
  if (!fileId) return { success: false, error: 'fileId wajib diisi' };
  var file = DriveApp.getFileById(String(fileId));
  var blob = file.getBlob();
  return {
    success: true,
    fileName: file.getName(),
    mimeType: blob.getContentType(),
    base64Data: Utilities.base64Encode(blob.getBytes())
  };
}

function handleSavePengajuan(payload) {
  var p = payload.pengajuan;
  if (!p) return { success: false, error: 'Data pengajuan kosong' };
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = getOrCreateSheet(ss, SHEET_NAMES.PENGAJUAN);
  var rows = sheet.getDataRange().getValues();

  var foundRow = -1;
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][0]) === String(p.kode)) {
      foundRow = i + 1;
      break;
    }
  }

  if (payload.isNew && foundRow === -1) {
    var year = new Date().getFullYear();
    var maxNum = 0;
    for (var j = 1; j < rows.length; j++) {
      var parts = String(rows[j][0]).split('-');
      if (parts.length === 3) {
        var n = parseInt(parts[2], 10);
        if (!isNaN(n) && n > maxNum) maxNum = n;
      }
    }
    p.kode = 'PLG-' + year + '-' + ('000000' + (maxNum + 1)).slice(-6);
  }

  var rowVals = [
    p.kode, p.layananId || '', p.layananNama || '', p.kategoriLayanan || '',
    String(p.nik || ''), p.namaWarga || '', p.desaId || '', p.desaNama || '',
    p.jalur || 'mandiri', p.diajukanOleh || '', p.status || 'Diajukan',
    p.catatan || '', p.nomorSurat || '', p.tanggalTerbit || '',
    p.namaPejabat || '', p.nipPejabat || '', p.keperluan || '',
    JSON.stringify(p.berkas || []), JSON.stringify(p.riwayat || []),
    p.dibuatPada || new Date().toISOString(), p.diubahPada || new Date().toISOString()
  ];

  if (foundRow > 0) {
    sheet.getRange(foundRow, 1, 1, rowVals.length).setValues([rowVals]);
  } else {
    sheet.appendRow(rowVals);
    sheet.getRange(sheet.getLastRow(), 5).setNumberFormat('@');
    var sheetBerkas = getOrCreateSheet(ss, SHEET_NAMES.BERKAS);
    (p.berkas || []).forEach(function(b) {
      sheetBerkas.appendRow([b.id, p.kode, b.persyaratanId, b.namaDokumen, b.fileName, b.fileSize || '', b.fileUrl || '', b.diunggahPada || '']);
    });
  }

  return { success: true, pengajuan: p };
}

function handleDeletePengajuan(kode) {
  var targetKode = String(kode || '').trim();
  if (!targetKode) return { success: false, error: 'Kode pengajuan kosong' };
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = getOrCreateSheet(ss, SHEET_NAMES.PENGAJUAN);
  var rows = sheet.getDataRange().getValues();
  for (var i = rows.length - 1; i >= 1; i--) {
    if (String(rows[i][0]).trim() === targetKode) {
      sheet.deleteRow(i + 1);
    }
  }
  var sheetBerkas = getOrCreateSheet(ss, SHEET_NAMES.BERKAS);
  var berkasRows = sheetBerkas.getDataRange().getValues();
  for (var j = berkasRows.length - 1; j >= 1; j--) {
    if (String(berkasRows[j][1]).trim() === targetKode) {
      sheetBerkas.deleteRow(j + 1);
    }
  }
  return { success: true };
}

function handleClearAllPengajuan() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = getOrCreateSheet(ss, SHEET_NAMES.PENGAJUAN);
  if (sheet.getLastRow() > 1) {
    sheet.deleteRows(2, sheet.getLastRow() - 1);
  }
  var sheetBerkas = getOrCreateSheet(ss, SHEET_NAMES.BERKAS);
  if (sheetBerkas.getLastRow() > 1) {
    sheetBerkas.deleteRows(2, sheetBerkas.getLastRow() - 1);
  }
  return { success: true };
}

function handleSaveWarga(w) {
  if (!w || !w.nik) return { success: false, error: 'NIK warga wajib ada' };
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = getOrCreateSheet(ss, SHEET_NAMES.WARGA);
  var rows = sheet.getDataRange().getValues();
  var rowVals = [String(w.nik), w.nama || '', String(w.tglLahir || ''), String(w.noHp || ''), w.alamat || '', w.desaId || '', w.desaNama || '', Boolean(w.terverifikasi), w.dibuatOleh || 'mandiri', w.dibuatPada || new Date().toISOString()];

  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][0]).trim() === String(w.nik).trim()) {
      sheet.getRange(i + 1, 1, 1, rowVals.length).setValues([rowVals]);
      sheet.getRange(i + 1, 1, 1, 4).setNumberFormat('@');
      return { success: true };
    }
  }
  sheet.appendRow(rowVals);
  sheet.getRange(sheet.getLastRow(), 1, 1, 4).setNumberFormat('@');
  return { success: true };
}

function handleSaveUser(payload) {
  var u = payload.user;
  if (!u || !u.username) return { success: false, error: 'User tidak valid' };
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = getOrCreateSheet(ss, SHEET_NAMES.USERS);
  var rows = sheet.getDataRange().getValues();

  var foundIdx = -1;
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][0]) === String(u.id) || String(rows[i][2]).toLowerCase() === String(u.username).toLowerCase()) {
      foundIdx = i + 1;
      break;
    }
  }

  var passPlain = payload.password || (u.role === 'desa' ? 'desa123' : 'admin123');
  var salt = foundIdx > 0 && !payload.password && !payload.resetPassword ? String(rows[foundIdx - 1][4]) : Utilities.getUuid();
  var hash = foundIdx > 0 && !payload.password && !payload.resetPassword ? String(rows[foundIdx - 1][3]) : hashPassword(passPlain, salt);

  var rowVals = [u.id, u.nama, u.username, hash, salt, u.role, u.desaId || '', u.desaNama || '', Boolean(u.aktif), Boolean(u.wajibGantiPassword)];
  if (foundIdx > 0) {
    sheet.getRange(foundIdx, 1, 1, rowVals.length).setValues([rowVals]);
  } else {
    sheet.appendRow(rowVals);
  }
  return { success: true };
}

function handleSaveLayanan(list) {
  if (!list || !list.length) return { success: false };
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = getOrCreateSheet(ss, SHEET_NAMES.LAYANAN);
  if (sheet.getLastRow() > 1) {
    sheet.deleteRows(2, sheet.getLastRow() - 1);
  }
  list.forEach(function(l) {
    sheet.appendRow([l.id, l.kategori, l.nama, l.deskripsi, JSON.stringify(l.persyaratan || []), l.estimasiHari, Boolean(l.aktif), l.kodeSuratPrefix]);
  });
  return { success: true };
}

function handleSaveSettings(settingsObj) {
  if (!settingsObj) return { success: false };
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = getOrCreateSheet(ss, SHEET_NAMES.SETTINGS);
  var rows = sheet.getDataRange().getValues();
  var jsonStr = JSON.stringify(settingsObj);

  var updated = false;
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][0]) === 'kecamatan_settings') {
      sheet.getRange(i + 1, 2).setValue(jsonStr);
      updated = true;
      break;
    }
  }
  if (!updated) sheet.appendRow(['kecamatan_settings', jsonStr]);

  if (settingsObj.usernameAdmin && settingsObj.passwordAdmin) {
    handleSaveUser({
      user: {
        id: 'usr-admin',
        nama: settingsObj.namaAdmin || 'Admin Kecamatan Pulung',
        username: settingsObj.usernameAdmin,
        role: 'admin',
        aktif: true,
        wajibGantiPassword: false
      },
      password: settingsObj.passwordAdmin
    });
  }
  return { success: true };
}

function handleAddLog(log) {
  if (!log) return { success: false };
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = getOrCreateSheet(ss, SHEET_NAMES.LOGS);
  sheet.appendRow([log.id || ('log-' + Date.now()), log.waktu || new Date().toISOString(), log.pengguna || '', log.peran || '', log.aksi || '', log.detail || '']);
  return { success: true };
}

// ================= PEMBACA DATA SHEET =================

function readDesaList(ss) {
  var rows = getOrCreateSheet(ss, SHEET_NAMES.DESA).getDataRange().getValues();
  var out = [];
  for (var i = 1; i < rows.length; i++) {
    out.push({ id: String(rows[i][0]), nama: String(rows[i][1]), kodePos: String(rows[i][2] || '63492'), alamatKantor: String(rows[i][3] || '') });
  }
  return out;
}

function readLayananList(ss) {
  var rows = getOrCreateSheet(ss, SHEET_NAMES.LAYANAN).getDataRange().getValues();
  var out = [];
  for (var i = 1; i < rows.length; i++) {
    var reqs = [];
    try { reqs = JSON.parse(rows[i][4] || '[]'); } catch (e) {}
    var normalizedReqs = (reqs || []).map(function(item, idx) {
      if (typeof item === 'string') {
        return { id: 'p-' + (idx + 1), nama: item, wajib: true };
      }
      return item;
    });
    out.push({
      id: String(rows[i][0]), kategori: String(rows[i][1]), nama: String(rows[i][2]),
      deskripsi: String(rows[i][3]), persyaratan: normalizedReqs, estimasiHari: Number(rows[i][5] || 1),
      aktif: rows[i][6] !== false, kodeSuratPrefix: String(rows[i][7] || '470')
    });
  }
  return out;
}

function readPengajuanList(ss) {
  var rows = getOrCreateSheet(ss, SHEET_NAMES.PENGAJUAN).getDataRange().getValues();
  var out = [];
  for (var i = rows.length - 1; i >= 1; i--) {
    var berkas = [];
    var riwayat = [];
    try { berkas = JSON.parse(rows[i][17] || '[]'); } catch (e) {}
    try { riwayat = JSON.parse(rows[i][18] || '[]'); } catch (e) {}
    out.push({
      kode: String(rows[i][0]), layananId: String(rows[i][1]), layananNama: String(rows[i][2]),
      kategoriLayanan: String(rows[i][3]), nik: String(rows[i][4]), namaWarga: String(rows[i][5]),
      desaId: String(rows[i][6]), desaNama: String(rows[i][7]), jalur: String(rows[i][8] || 'mandiri'),
      diajukanOleh: String(rows[i][9]), status: String(rows[i][10]), catatan: String(rows[i][11] || ''),
      nomorSurat: String(rows[i][12] || ''), tanggalTerbit: String(rows[i][13] || ''),
      namaPejabat: String(rows[i][14] || ''), nipPejabat: String(rows[i][15] || ''),
      keperluan: String(rows[i][16] || ''), berkas: berkas, riwayat: riwayat,
      dibuatPada: String(rows[i][19] || ''), diubahPada: String(rows[i][20] || '')
    });
  }
  return out;
}

function readWargaList(ss) {
  var rows = getOrCreateSheet(ss, SHEET_NAMES.WARGA).getDataRange().getValues();
  var out = [];
  for (var i = 1; i < rows.length; i++) {
    out.push(rowToWarga(rows[i]));
  }
  return out;
}

function rowToWarga(r) {
  return {
    nik: String(r[0]).trim(), nama: String(r[1]), tglLahir: formatSheetDate(r[2]),
    noHp: String(r[3] || ''), alamat: String(r[4] || ''), desaId: String(r[5] || 'desa-01'),
    desaNama: String(r[6] || 'Pulung'), terverifikasi: Boolean(r[7]),
    dibuatOleh: String(r[8] || 'mandiri'), dibuatPada: String(r[9] || '')
  };
}

function readPublicUsersList(ss) {
  var rows = getOrCreateSheet(ss, SHEET_NAMES.USERS).getDataRange().getValues();
  var out = [];
  for (var i = 1; i < rows.length; i++) {
    out.push({
      id: String(rows[i][0]), nama: String(rows[i][1]), username: String(rows[i][2]),
      role: String(rows[i][5]), desaId: String(rows[i][6] || ''), desaNama: String(rows[i][7] || ''),
      aktif: Boolean(rows[i][8]), wajibGantiPassword: Boolean(rows[i][9])
    });
  }
  return out;
}

function readLogsList(ss) {
  var rows = getOrCreateSheet(ss, SHEET_NAMES.LOGS).getDataRange().getValues();
  var out = [];
  var start = Math.max(1, rows.length - 100);
  for (var i = rows.length - 1; i >= start; i--) {
    out.push({ id: String(rows[i][0]), waktu: String(rows[i][1]), pengguna: String(rows[i][2]), peran: String(rows[i][3]), aksi: String(rows[i][4]), detail: String(rows[i][5]) });
  }
  return out;
}

function readSettingsObj(ss) {
  var rows = getOrCreateSheet(ss, SHEET_NAMES.SETTINGS).getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][0]) === 'kecamatan_settings') {
      try { return JSON.parse(rows[i][1]); } catch (e) { return null; }
    }
  }
  return null;
}

function formatSheetDate(val) {
  if (val instanceof Date) {
    return Utilities.formatDate(val, 'Asia/Jakarta', 'yyyy-MM-dd');
  }
  return String(val || '').trim();
}

function hashPassword(password, salt) {
  var raw = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, password + salt, Utilities.Charset.UTF_8);
  var hex = '';
  for (var i = 0; i < raw.length; i++) {
    var b = raw[i];
    if (b < 0) b += 256;
    var byteString = b.toString(16);
    if (byteString.length === 1) byteString = '0' + byteString;
    hex += byteString;
  }
  return hex;
}

function createJsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}

function getOrCreateSheet(ss, name) {
  var s = ss.getSheetByName(name);
  return s ? s : ss.insertSheet(name);
}

function getOrCreateRootFolder() {
  var iter = DriveApp.getFoldersByName(DRIVE_ROOT_NAME);
  return iter.hasNext() ? iter.next() : DriveApp.createFolder(DRIVE_ROOT_NAME);
}

function getOrCreateSubFolder(parent, name) {
  var iter = parent.getFoldersByName(name);
  return iter.hasNext() ? iter.next() : parent.createFolder(name);
}
