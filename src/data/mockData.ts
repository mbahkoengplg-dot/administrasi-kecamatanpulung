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
      { id: 'p2', nama: 'Foto KTP-el Pemohon / Kepala Keluarga', wajib: true },
      { id: 'p3', nama: 'Surat Pengantar / Formulir F-1.01 dari Desa', wajib: true },
      { id: 'p4', nama: 'Dokumen Pendukung Perubahan (Buku Nikah/Akta/Ijazah)', wajib: false },
    ],
  },
  {
    id: 'layanan-02',
    kategori: 'Pencatatan Sipil',
    nama: 'Akte Kelahiran',
    deskripsi: 'Pengajuan penerbitan Kutipan Akte Kelahiran baru bagi warga wilayah Kecamatan Pulung.',
    estimasiHari: 2,
    aktif: true,
    kodeSuratPrefix: '474.1',
    persyaratan: [
      { id: 'p1', nama: 'Surat Keterangan Lahir dari Bidan / Puskesmas / RS', wajib: true },
      { id: 'p2', nama: 'Foto Kartu Keluarga (KK) & KTP Kedua Orang Tua', wajib: true },
      { id: 'p3', nama: 'Foto Buku Nikah / Akta Perkawinan Orang Tua', wajib: true },
      { id: 'p4', nama: 'Formulir F-2.01 / Pengantar dari Desa', wajib: true },
    ],
  },
  {
    id: 'layanan-03',
    kategori: 'Pencatatan Sipil',
    nama: 'Akte Kematian',
    deskripsi: 'Pengajuan penerbitan Kutipan Akte Kematian dan pembaruan status Kartu Keluarga.',
    estimasiHari: 2,
    aktif: true,
    kodeSuratPrefix: '474.3',
    persyaratan: [
      { id: 'p1', nama: 'Surat Keterangan Kematian dari Desa / Puskesmas / RS', wajib: true },
      { id: 'p2', nama: 'Foto Kartu Keluarga (KK) & KTP Almarhum/Almarhumah', wajib: true },
      { id: 'p3', nama: 'Foto KTP Pelapor / Ahli Waris', wajib: true },
      { id: 'p4', nama: 'Formulir F-2.01 dari Balai Desa', wajib: true },
    ],
  },
  {
    id: 'layanan-04',
    kategori: 'Perpindahan Penduduk',
    nama: 'Pindah Antar Desa/Kecamatan',
    deskripsi: 'Pengurusan Surat Keterangan Pindah Warga Negara Indonesia (SKPWNI) keluar antar desa atau antar kecamatan.',
    estimasiHari: 1,
    aktif: true,
    kodeSuratPrefix: '475',
    persyaratan: [
      { id: 'p1', nama: 'Foto Kartu Keluarga (KK) Asli', wajib: true },
      { id: 'p2', nama: 'Foto KTP-el Pemohon yang Pindah', wajib: true },
      { id: 'p3', nama: 'Formulir F-1.03 & Surat Pengantar Pindah dari Desa Asal', wajib: true },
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
      { id: 'p2', nama: 'Foto KTP-el & Kartu Keluarga Pemohon / Tujuan', wajib: true },
      { id: 'p3', nama: 'Surat Pengantar Pindah Datang dari Desa Tujuan', wajib: true },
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
