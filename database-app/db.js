const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'toko_online'
});

// Test koneksi
db.connect(err => {
    if (err) {
        console.error('Gagal terhubung ke database:', err);
        return;
    }
    console.log('Database terkoneksi!');
});

module.exports = db;
