const express = require("express");
const router = express.Router();

const {
    createSiswa,
    getAllSiswa,
    updateSiswa,
    deleteSiswa
} = require("../controllers/siswaController");

// CREATE
router.post("/", createSiswa);

// READ semua siswa
router.get("/", getAllSiswa);

// UPDATE
router.put("/:kode_siswa", updateSiswa);

// DELETE
router.delete("/:kode_siswa", deleteSiswa);

module.exports = router;