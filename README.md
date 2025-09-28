# Express Module F1D022081

## Deskripsi

Proyek ini adalah sebuah server web sederhana yang dibangun menggunakan Express.js. Aplikasi ini menunjukkan dasar-dasar routing, penggunaan modul, dan pembuatan API sederhana untuk mengelola data profil.

Server ini memiliki beberapa endpoint utama:
* Endpoint root (`/`) untuk menampilkan identitas dasar.
* Endpoint kalkulasi (`/hitung`) untuk menunjukkan penggunaan fungsi dari modul terpisah.
* Endpoint profil (`/profile`) yang mengelola sekumpulan data profil, memungkinkan pengambilan semua data atau data spesifik berdasarkan ID atau NIM.

## Instalasi dan Menjalankan Proyek

1.  **Instalasi Dependensi**
    Pastikan Anda memiliki Node.js dan npm terinstal. Buka terminal di direktori proyek dan jalankan perintah berikut:
    ```bash
    npm install
    ```

2.  **Menjalankan Server**
    Setelah instalasi selesai, jalankan server dengan perintah:
    ```bash
    node index.js
    ```
    Server akan aktif dan berjalan di `http://localhost:3000`.

## Output Endpoint

Berikut adalah rincian endpoint yang tersedia dan outputnya dalam bentuk gambar.

### 1. `GET /`

Menampilkan nama dan NIM pemilik proyek.

**Output:**

![Output root](screenshots/1.png)

### 2. `GET /hitung`

Menghitung hasil penjumlahan 8 + 10.

**Output:**

![Output hitung](screenshots/2.png)

### 3. `GET /profile`
Menampilkan semua data profil yang tersedia dalam format JSON.

**Output:**

![Output semua profile](screenshots/3.png)

### 4. `GET /profile/:param`

Menampilkan data profil spesifik berdasarkan parameter yang diberikan (`id` atau `nim`).

**Contoh Output (berdasarkan NIM `F1D022081`):**

![Output profile by NIM](screenshots/4.png)

**Contoh Output (berdasarkan ID `1`):**

![Output profile by ID](screenshots/5.png)