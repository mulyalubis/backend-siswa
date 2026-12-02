const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

const siswaRoutes = require("./routes/siswaRoutes");
app.use("/api/siswa", siswaRoutes);

// Test API
app.get("/", (req, res) => {
    res.send("Backend CRUD berhasil berjalan!");
});

// Jalankan server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});