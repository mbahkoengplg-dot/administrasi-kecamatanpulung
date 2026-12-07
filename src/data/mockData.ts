import { Desa, Layanan, Pengajuan, UserAccount, Warga } from '../types';

export const DAFTAR_DESA_PULUNG: Desa[] = [
  { id: 'desa-01', nama: 'Pulung', kodePos: '63492', alamatKantor: 'Jl. Raya Pulung No. 12' },
  { id: 'desa-02', nama: 'Banaran', kodePos: '63492', alamatKantor: 'Jl. Desa Banaran No. 05' },
  { id: 'desa-03', nama: 'Bedrug', kodePos: '63492', alamatKantor: 'Jl. Balai Desa Bedrug' },
  { id: 'desa-04', nama: 'Bekiring', kodePos: '63492', alamatKantor: 'Jl. Raya Bekiring' },
  { id: 'desa-05', nama: 'Karangpatihan', kodePos: '63492', alamatKantor: 'Jl. Desa Karangpatihan No. 03' },
  { id: 'desa-06', nama: 'Kesugihan', kodePos: '63492', alamatKantor: 'Jl. Balai Desa Kesugihan' },
  { id: 'desa-07', nama: 'Munggung', kodePos: '63492', alamatKantor: 'Jl. Desa Munggung' },
  { id: 'desa-08', nama: 'Patik', kodePos: '63492', alamatKantor: 'Jl. Balai Desa Patik' },
  { id: 'desa-09', nama: 'Plunturan', kodePos: '63492', alamatKantor: 'Jl. Reyog Budaya Plunturan' },
  { id: 'desa-10', nama: 'Pomahan', kodePos: '63492', alamatKantor: 'Jl. Balai Desa Pomahan' },
  { id: 'desa-11', nama: 'Serag', kodePos: '63492', alamatKantor: 'Jl. Desa Serag' },
  { id: 'desa-12', nama: 'Sidoharjo', kodePos: '63492', alamatKantor: 'Jl. Balai Desa Sidoharjo' },
  { id: 'desa-13', nama: 'Singgahan', kodePos: '63492', alamatKantor: 'Jl. Air Terjun Singgahan' },
  { id: 'desa-14', nama: 'Turlan', kodePos: '63492', alamatKantor: 'Jl. Balai Desa Turlan' },
  { id: 'desa-15', nama: 'Wagir Kidul', kodePos: '63492', alamatKantor: 'Jl. Raya Wagir Kidul' },
  { id: 'desa-16', nama: 'Wayang', kodePos: '63492', alamatKantor: 'Jl. Balai Desa Wayang' },
  { id: 'desa-17', nama: 'Wotan', kodePos: '63492', alamatKantor: 'Jl. Desa Wotan' },
  { id: 'desa-18', nama: 'Wates', kodePos: '63492', alamatKantor: 'Jl. Lingkar Wates Pulung' },
];

export const MASTER_LAYANAN: Layanan[] = [
  {
    id: 'layanan-01',
    kategori: 'Administrasi Kependudukan',
    nama: 'Kartu Keluarga',
    deskripsi: 'Pengajuan pembuatan Kartu Keluarga (KK) baru, pembaruan data anggota keluarga, atau cetak ulang KK.',
    estimasiHari: 1,
    aktif: true,
    kodeSuratPrefix: '470',
    persyaratan: [
      { id: 'p1', nama: 'Foto Kartu Keluarga (KK) Asli / Lama', wajib: true },
      {
        id: 'p2',
        nama: 'Foto KTP-el Pemohon / Kepala Keluarga',
        wajib: false,
        deskripsi: 'Tidak wajib dilampirkan.',
      },
      { id: 'p3', nama: 'Surat Pengantar dari Desa', wajib: true },
      { id: 'p4', nama: 'Dokumen Pendukung Perubahan (Buku Nikah/Akta/Ijazah)', wajib: false },
    ],
  },
  {
    id: 'layanan-02',
    kategori: 'Pencatatan Sipil',
    nama: 'Akta Kelahiran',
    deskripsi: 'Pengajuan penerbitan Kutipan Akta Kelahiran baru bagi warga wilayah Kecamatan Pulung.',
    estimasiHari: 2,
    aktif: true,
    kodeSuratPrefix: '474.1',
    persyaratan: [
      { id: 'p1', nama: 'Surat Keterangan Lahir dari Bidan / Puskesmas / RS', wajib: true },
      {
        id: 'p2',
        nama: 'Foto Kartu Keluarga (KK)',
        wajib: true,
        deskripsi: 'Berkas KK disendirikan (tidak digabung dengan KTP).',
      },
      {
        id: 'p3',
        nama: 'Foto KTP Kedua Orang Tua',
        wajib: false,
        deskripsi: 'Tidak wajib; diunggah terpisah dari berkas KK.',
      },
      { id: 'p4', nama: 'Foto Buku Nikah / Akta Perkawinan Orang Tua', wajib: true },
      {
        id: 'p5',
        nama: 'Formulir F-2.01',
        wajib: true,
        deskripsi: 'Disendirikan (tidak digabung dengan pengantar desa).',
      },
      {
        id: 'p6',
        nama: 'Surat Pengantar dari Desa',
        wajib: true,
        deskripsi: 'Disendirikan (tidak digabung dengan Formulir F-2.01).',
      },
    ],
  },
  {
    id: 'layanan-03',
    kategori: 'Pencatatan Sipil',
    nama: 'Akta Kematian',
    deskripsi: 'Pengajuan penerbitan Kutipan Akta Kematian dan pembaruan status Kartu Keluarga.',
    estimasiHari: 2,
    aktif: true,
    kodeSuratPrefix: '474.3',
    persyaratan: [
      { id: 'p1', nama: 'Surat Keterangan Kematian dari Desa', wajib: true },
      {
        id: 'p2',
        nama: 'Surat Keterangan Kematian dari RS / Dokter / Paramedis',
        wajib: false,
        deskripsi: 'Wajib dilampirkan untuk kondisi meninggal di Rumah Sakit / fasilitas kesehatan.',
      },
      {
        id: 'p3',
        nama: 'Foto Kartu Keluarga (KK)',
        wajib: true,
        deskripsi: 'Berkas KK dipisah; tidak menggunakan KTP orang yang meninggal.',
      },
      {
        id: 'p4',
        nama: 'Foto KTP Pelapor / Ahli Waris',
        wajib: false,
        deskripsi: 'KTP pelapor tidak wajib.',
      },
      { id: 'p5', nama: 'Formulir F-2.01 dari Balai Desa', wajib: true },
    ],
  },
  {
    id: 'layanan-04',
    kategori: 'Perpindahan Penduduk',
    nama: 'Pindah Antar Desa/Kecamatan',
    deskripsi: 'Pengurusan Surat Keterangan Pindah Warga Negara Indonesia (SKPWNI) keluar antar desa/kecamatan atau pecah KK.',
    estimasiHari: 1,
    aktif: true,
    kodeSuratPrefix: '475',
    persyaratan: [
      { id: 'p1', nama: 'Foto Kartu Keluarga (KK) Asli', wajib: true },
      {
        id: 'p2',
        nama: 'Foto KTP-el Pemohon yang Pindah',
        wajib: false,
        deskripsi: 'KTP tidak wajib dilampirkan.',
      },
      {
        id: 'p3',
        nama: 'Formulir F-1.03 (Pindah WNI)',
        wajib: true,
        deskripsi: 'Dipisah dari pengantar desa. Tidak diperlukan untuk pecah KK dengan alamat yang sama.',
      },
      {
        id: 'p4',
        nama: 'Surat Pengantar Pindah dari Desa Asal',
        wajib: true,
        deskripsi: 'Dipisah dari Formulir F-1.03. Tidak diperlukan untuk pecah KK dengan alamat yang sama.',
      },
    ],
  },
  {
    id: 'layanan-05',
    kategori: 'Perpindahan Penduduk',
    nama: 'Pindah Datang antar Desa/Kecamatan',
    deskripsi: 'Pengurusan lapor datang dan penerbitan Kartu Keluarga baru bagi penduduk pindah masuk antar desa/kecamatan.',
    estimasiHari: 1,
    aktif: true,
    kodeSuratPrefix: '475.1',
    persyaratan: [
      { id: 'p1', nama: 'Surat Keterangan Pindah (SKPWNI) dari Daerah Asal', wajib: true },
      {
        id: 'p2',
        nama: 'Foto Kartu Keluarga (KK) Pemohon / Tujuan',
        wajib: true,
        deskripsi: 'Berkas KK dipisahkan dari KTP.',
      },
      {
        id: 'p3',
        nama: 'Foto KTP-el Pemohon',
        wajib: false,
        deskripsi: 'KTP tidak wajib dan dipisahkan dari berkas KK.',
      },
      { id: 'p4', nama: 'Surat Pengantar Pindah Datang dari Desa Tujuan', wajib: true },
    ],
  },
];

export const INITIAL_PETUGAS_ACCOUNTS: UserAccount[] = [
  {
    id: 'usr-admin',
    nama: 'Admin Kecamatan Pulung',
    username: 'admin',
    role: 'admin',
    aktif: true,
  },
];

export const INITIAL_WARGA_DATA: Warga[] = [];

export const INITIAL_PENGAJUAN: Pengajuan[] = [];
