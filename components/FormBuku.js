"use client";
// components/FormBuku.js - form tambah/ubah buku, dengan combobox kategori
import { useActionState } from "react";
import Link from "next/link";
import { simpanBuku } from "@/app/buku/actions";

export default function FormBuku({ daftarKategori, buku }) {
  const [state, formAction, sedangProses] = useActionState(simpanBuku, {});

  // Nilai awal kolom: isian terakhir (bila tadi ada galat), atau data buku (saat ubah), atau kosong
  const awal = state.nilai ?? buku ?? {};
  const galat = state.galat ?? {};

  return (
    <form action={formAction} className="form">
      <input type="hidden" name="id" defaultValue={buku?.id ?? ""} />

      <label htmlFor="judul">Judul</label>
      <input id="judul" name="judul" defaultValue={awal.judul ?? ""} />
      {galat.judul && <p className="galat">{galat.judul}</p>}

      <label htmlFor="penulis">Penulis</label>
      <input id="penulis" name="penulis" defaultValue={awal.penulis ?? ""} />
      {galat.penulis && <p className="galat">{galat.penulis}</p>}

      <label htmlFor="tahun">Tahun Terbit</label>
      <input id="tahun" name="tahun" type="number" defaultValue={awal.tahun ?? ""} />
      {galat.tahun && <p className="galat">{galat.tahun}</p>}

      <label htmlFor="harga">Harga (Rp)</label>
      <input
        id="harga"
        name="harga"
        type="number"
        step="0.01"
        defaultValue={awal.harga ?? ""}
      />
      {galat.harga && <p className="galat">{galat.harga}</p>}

      <label htmlFor="stok">Stok</label>
      <input
        id="stok"
        name="stok"
        type="number"
        defaultValue={awal.stok ?? 0}
      />
      {galat.stok && <p className="galat">{galat.stok}</p>}

      <label htmlFor="kategori_id">Kategori</label>
      <select
        id="kategori_id"
        name="kategori_id"
        key={awal.kategori_id ?? ""}
        defaultValue={awal.kategori_id ?? ""}
      >
        <option value="">-- Pilih kategori --</option>
        {daftarKategori.map((kategori) => (
          <option key={kategori.id} value={kategori.id}>
            {kategori.nama}
          </option>
        ))}
      </select>
      {galat.kategori_id && <p className="galat">{galat.kategori_id}</p>}

      <div className="tombol-form">
        <button type="submit" className="tombol" disabled={sedangProses}>
          {sedangProses ? "Menyimpan..." : "Simpan"}
        </button>
        <Link href="/buku" className="tombol tombol-abu">
          Batal
        </Link>
      </div>
    </form>
  );
}