// app/tentang/page.js - Tugas 1: halaman statis tentang aplikasi. Alamat: /tentang
export default function HalamanTentang() {
  return (
    <div>
      <h1>Tentang Aplikasi</h1>
      <p>
        Katalog Buku adalah aplikasi latihan untuk mencatat buku dan kategorinya. Aplikasi ini
        dibuat dengan Next.js dan React, dan datanya disimpan di MySQL.
      </p>
      <ul>
        <li>Mengelola kategori buku.</li>
        <li>Mengelola data buku beserta kategorinya.</li>
        <li>Mencari buku berdasarkan judul.</li>
      </ul>
    </div>
  );
}          