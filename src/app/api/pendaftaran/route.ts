// src/app/api/pendaftaran/route.ts
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const data = await req.json();

  // Kirim data ke backend eksternal atau simpan ke database
  console.log("Data diterima:", data);

  return NextResponse.json({ success: true });
}
