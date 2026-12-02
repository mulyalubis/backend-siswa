const db = require("../config/db");

// CREATE
const createSiswa = async (req, res) => {
  try {
    const {
      nama_siswa,
      alamat_siswa,
      tgl_lahir_siswa,
      jurusan_siswa,
    } = req.body;

    const sql = `
      INSERT INTO siswa
      (nama_siswa, alamat_siswa, tgl_lahir_siswa, jurusan_siswa)
      VALUES (?, ?, ?, ?)
    `;

    const [result] = await db.promise().query(sql, [
      nama_siswa,
      alamat_siswa,
      tgl_lahir_siswa,
      jurusan_siswa,
    ]);

    res.status(201).json({
      message: "Data siswa berhasil ditambahkan",
      kode_siswa: result.insertId,
    });
  } catch (error) {
    res.status(500).json({
      message: "Gagal menambahkan data siswa",
      error: error.message,
    });
  }
};


// READ
const getAllSiswa = async (req, res) => {
    const sql = "SELECT * FROM siswa";

    const [result] = await db.promise().query(sql);

    res.json(result);
};


// UPDATE
const updateSiswa = async (req, res) => {
    const { kode_siswa } = req.params;

    const { nama_siswa, alamat_siswa, tgl_lahir_siswa, jurusan_siswa } = req.body;

    const sql = `
        UPDATE siswa
        SET nama_siswa = ?,
            alamat_siswa = ?,
            tgl_lahir_siswa = ?,
            jurusan_siswa = ?
        WHERE kode_siswa = ?
    `;

    await db.promise().query(sql, [
        nama_siswa,
        alamat_siswa,
        tgl_lahir_siswa,
        jurusan_siswa,
        kode_siswa
    ]);

    res.json({
        message: "Data siswa berhasil diperbarui"
    });
};


// DELETE
const deleteSiswa = async (req, res) => {
    const { kode_siswa } = req.params;

    const sql = "DELETE FROM siswa WHERE kode_siswa = ?";

    await db.promise().query(sql, [kode_siswa]);

    res.json({
        message: "Data siswa berhasil dihapus"
    });
};


// EXPORT
module.exports = {
    createSiswa,
    getAllSiswa,
    updateSiswa,
    deleteSiswa
};