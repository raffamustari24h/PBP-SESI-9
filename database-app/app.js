const express = require('express');
const db = require('./db');
const app = express();

app.use(express.json());

// ================================
// GET /produk  → ambil semua data
// ================================
app.get('/produk', (req, res) => {
    const sql = "SELECT * FROM produk";

    db.query(sql, (err, result) => {
        if (err) throw err;
        res.json(result);
    });
});

// =======================================
// GET /produk/:id → ambil data berdasar ID
// =======================================
app.get('/produk/:id', (req, res) => {
    const { id } = req.params;

    const sql = "SELECT * FROM produk WHERE id_produk = ?";

    db.query(sql, [id], (err, result) => {
        if (err) throw err;

        if (result.length === 0) {
            return res.status(404).json({
                message: "Produk tidak ditemukan"
            });
        }

        res.json(result[0]);
    });
});

// =============================
// POST /produk → tambah produk
// =============================
app.post('/produk', (req, res) => {
    const { nama_produk, jml_stock, harga } = req.body;

    const sql = "INSERT INTO produk (nama_produk, jml_stock, harga) VALUES (?, ?, ?)";

    db.query(sql, [nama_produk, jml_stock, harga], (err, result) => {
        if (err) throw err;

        res.json({
            message: "Produk berhasil ditambahkan!",
            insertedId: result.insertId
        });
    });
});

// =============================
// PUT /produk/:id → update produk
// =============================
app.put('/produk/:id', (req, res) => {
    const { id } = req.params;
    const { nama_produk, jml_stock, harga } = req.body;

    const sql = "UPDATE produk SET nama_produk=?, jml_stock=?, harga=? WHERE id_produk=?";

    db.query(sql, [nama_produk, jml_stock, harga, id], (err, result) => {
        if (err) throw err;

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Produk tidak ditemukan"
            });
        }

        res.json({
            message: "Produk berhasil diperbarui!"
        });
    });
});

// =============================
// DELETE /produk/:id → hapus produk
// =============================
app.delete('/produk/:id', (req, res) => {
    const { id } = req.params;

    const sql = "DELETE FROM produk WHERE id_produk=?";

    db.query(sql, [id], (err, result) => {
        if (err) throw err;

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Produk tidak ditemukan"
            });
        }

        res.json({
            message: "Produk berhasil dihapus!"
        });
    });
});

// =============================
// Menjalankan server
// =============================
app.listen(3000, () => {
    console.log("Server running on port 3000");
});