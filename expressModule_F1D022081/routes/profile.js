const express = require("express");
const router = express.Router();

const profiles = [
    { id: "1", nim: "F1D022081", nama: "Nabila Noor Azizah", hobi: "Membaca" },
    { id: "2", nim: "F1D022118", nama: "Excel Caesariano", hobi: "Mendengar Cerita" },
    { id: "3", nim: "F1D022120", nama: "Jane Smith", hobi: "Menulis" },
    { id: "4", nim: "F1D022130", nama: "John Doe", hobi: "Bersepeda" },
    { id: "5", nim: "F1D022145", nama: "Alice Johnson", hobi: "Memasak" }
];

router.get("/", (_req, res) => {
    res.json(profiles);
});

router.get("/:param", (req, res) => {
    const { param } = req.params;
    const profile = profiles.find((p) => p.id === param || p.nim === param);

    if (profile) {
        res.json(profile);
    } else {
        res.status(404).json({ message: "Profile not found" });
    }
});

module.exports = router;