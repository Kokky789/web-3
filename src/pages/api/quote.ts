import type { APIRoute } from 'astro';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { tmpdir } from 'node:os';

export const prerender = false;

const dataFile = process.env.VERCEL
  ? join(tmpdir(), 'phaentong-quotes.json')
  : join(process.cwd(), 'data', 'quotes.json');

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const name = String(body.name ?? '').trim().slice(0, 100);
    const phone = String(body.phone ?? '').replace(/[^0-9+\- ]/g, '').slice(0, 30);
    const interest = String(body.interest ?? '').trim().slice(0, 120);
    const details = String(body.details ?? '').trim().slice(0, 1000);

    if (!name || phone.length < 9) {
      return Response.json({ ok: false, message: 'กรุณากรอกชื่อและเบอร์โทรให้ครบถ้วน' }, { status: 400 });
    }

    await mkdir(dirname(dataFile), { recursive: true });
    let quotes: unknown[] = [];
    try {
      quotes = JSON.parse(await readFile(dataFile, 'utf8'));
      if (!Array.isArray(quotes)) quotes = [];
    } catch {
      quotes = [];
    }

    const quote = { id: crypto.randomUUID(), name, phone, interest, details, createdAt: new Date().toISOString() };
    quotes.push(quote);
    await writeFile(dataFile, JSON.stringify(quotes, null, 2), 'utf8');
    console.info('[quote-request]', JSON.stringify(quote));

    return Response.json({ ok: true, message: 'รับข้อมูลแล้ว ทีมงานจะติดต่อกลับโดยเร็วที่สุด' });
  } catch {
    return Response.json({ ok: false, message: 'ไม่สามารถส่งข้อมูลได้ กรุณาโทร 099-782-4956' }, { status: 500 });
  }
};
