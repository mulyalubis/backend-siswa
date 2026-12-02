
-- Membuat database
CREATE DATABASE db_sekolah;

-- Menggunakan database
USE db_sekolah;

-- Membuat tabel siswa
CREATE TABLE siswa (
    kode_siswa INT NOT NULL AUTO_INCREMENT,
    nama_siswa VARCHAR(50) DEFAULT NULL,
    alamat_siswa VARCHAR(100) DEFAULT NULL,
    tgl_lahir_siswa DATE DEFAULT NULL,
    jurusan_siswa VARCHAR(50) DEFAULT NULL,

    PRIMARY KEY (kode_siswa)
);
