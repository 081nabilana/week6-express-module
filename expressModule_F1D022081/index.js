const express = require("express");
const { tambah } = require("./utils/math");
const profileRouter = require("./routes/profile");

const app = express();
const port = 3000;

app.get("/", (req, res) => {
    res.send("Nama: Nabila Noor Azizah | NIM: F1D022081");
});

app.get("/hitung", (req, res) => {
    const hasil = tambah(8, 10);
    res.send(`Hasil penjumlahan 8 + 10 = ${hasil}`);
});

app.use("/profile", profileRouter);

app.listen(port, () => {
    console.log(`Server aktif di http://localhost:${port}`);
});