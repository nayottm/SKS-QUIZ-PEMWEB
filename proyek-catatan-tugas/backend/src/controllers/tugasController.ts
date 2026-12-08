import type { Request, Response } from 'express';
import { Prisma } from '@prisma/client';
import { prisma } from '../lib/prisma.js';

// data kategori ikut dimuat (JOIN) di setiap response
const denganKategori = { kategori: true } as const;

// teks kategori dari form -> perintah relasi Prisma
function relasiKategori(nama?: string | null) {
  const bersih = nama?.trim();
  if (!bersih) return undefined;
  return {
    connectOrCreate: {
      where: { nama: bersih },
      create: { nama: bersih },
    },
  };
}

// Prisma melempar P2025 jika record yang di-update/delete tidak ada
function tidakAda(err: unknown) {
  return err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2025';
}

// GET /api/tugas?status=aktif|selesai&cari=kata
export async function getSemua(req: Request, res: Response) {
  const { status, cari } = req.query;
  const where: Prisma.TugasWhereInput = {};
  if (status === 'aktif') where.selesai = false;
  if (status === 'selesai') where.selesai = true;
  if (typeof cari === 'string' && cari.trim()) {
    where.judul = { contains: cari.trim(), mode: 'insensitive' };
  }

  const daftar = await prisma.tugas.findMany({
    where,
    include: denganKategori,
    orderBy: [{ selesai: 'asc' }, { dibuat: 'desc' }],
  });
  res.json(daftar);
}

// GET /api/tugas/:id
export async function getSatu(req: Request, res: Response) {
  const id = Number(req.params.id);
  const tugas = await prisma.tugas.findUnique({
    where: { id },
    include: denganKategori,
  });
  if (!tugas) {
    return res.status(404).json({ error: `Tugas ${id} tidak ditemukan` });
  }
  res.json(tugas);
}

// POST /api/tugas
export async function buat(req: Request, res: Response) {
  const { judul, catatan, kategori } = req.body;
  const tugas = await prisma.tugas.create({
    data: {
      judul: judul.trim(),
      catatan: catatan?.trim() || null,
      kategori: relasiKategori(kategori),
    },
    include: denganKategori,
  });
  res.status(201).json(tugas);
}

// PUT /api/tugas/:id
export async function ubah(req: Request, res: Response) {
  const id = Number(req.params.id);
  const { judul, catatan, selesai, kategori } = req.body;
  try {
    const tugas = await prisma.tugas.update({
      where: { id },
      data: {
        judul: judul.trim(),
        catatan: catatan?.trim() || null,
        selesai: selesai ?? false,
        kategori: relasiKategori(kategori) ?? { disconnect: true },
      },
      include: denganKategori,
    });
    res.json(tugas);
  } catch (err) {
    if (tidakAda(err)) {
      return res.status(404).json({ error: `Tugas ${id} tidak ditemukan` });
    }
    throw err;
  }
}

// DELETE /api/tugas/:id
export async function hapus(req: Request, res: Response) {
  const id = Number(req.params.id);
  try {
    const tugas = await prisma.tugas.delete({ where: { id } });
    res.json(tugas);
  } catch (err) {
    if (tidakAda(err)) {
      return res.status(404).json({ error: `Tugas ${id} tidak ditemukan` });
    }
    throw err;
  }
}
