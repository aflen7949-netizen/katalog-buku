// app/kategori/[id]/page.js - Tugas 2: detail kategori + daftar bukunya. Alamat: /kategori/1
import Link from "next/link";
import { notFound } from "next/navigation";
import db from "@/lib/db";

export default async function HalamanDetailKategori({ params }) {
  const { id } = await params;

  const [hasil] = await db.query("SELECT * FROM kategori WHERE id = ?", [id]);
  const kategori = hasil[0];
  if (!kategori) notFound();

  const [daftarBuku] = await db.query(
    "SELECT id, judul, penulis FROM buku WHERE kategori_id = ? ORDER BY judul",
    [id]
  );

  return (
    <div>
      <h1>Kategori: {kategori.nama}</h1>
      <ul>
        {daftarBuku.map((buku) => (
          <li key={buku.id}>
            <Link href={`/buku/${buku.id}`}>{buku.judul}</Link> - {buku.penulis}
          </li>
        ))}
      </ul>
      {daftarBuku.length === 0 && <p>Belum ada buku di kategori ini.</p>}
      <p>
        <Link href="/kategori">&larr; Kembali ke daftar kategori</Link>
      </p>
    </div>
  );
}