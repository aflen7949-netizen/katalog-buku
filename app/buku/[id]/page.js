// app/buku/[id]/page.js - detail satu buku. Alamat: /buku/1, /buku/2, dan seterusnya.
import Link from "next/link";
import { notFound } from "next/navigation";
import db from "@/lib/db";
import { formatRupiah } from "@/lib/format";

export default async function HalamanDetailBuku({ params }) {
  const { id } = await params;

  const [hasil] = await db.query(
    `SELECT buku.*, kategori.nama AS nama_kategori
     FROM buku
     JOIN kategori ON kategori.id = buku.kategori_id
     WHERE buku.id = ?`,
    [id]
  );

  const buku = hasil[0];
  if (!buku) notFound();

  return (
    <div>
      <h1>{buku.judul}</h1>
      <table>
        <tbody>
          <tr><th>Penulis</th><td>{buku.penulis}</td></tr>
          <tr><th>Tahun Terbit</th><td>{buku.tahun}</td></tr>
          <tr><th>Harga</th><td>{formatRupiah(buku.harga)}</td></tr>
          <tr><th>Stok</th><td>{buku.stok}</td></tr>
          <tr><th>Kategori</th><td>{buku.nama_kategori}</td></tr>
        </tbody>
      </table>
      <p className="aksi">
        <Link href={`/buku/${buku.id}/ubah`} className="tombol">
          Ubah
        </Link>
        <Link href="/buku">&larr; Kembali ke daftar buku</Link>
      </p>
    </div>
  );
}