import { NextResponse } from 'next/server';
import { extractTextFromFile } from '@/lib/extractText';
import { analyzeCV } from '@/lib/geminiPrompt';

export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file');

    if (!file) {
      return NextResponse.json(
        { error: 'File CV tidak ditemukan.' },
        { status: 400 }
      );
    }

    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json(
        { error: 'Ukuran file melebihi batas maksimal 5MB.' },
        { status: 400 }
      );
    }

    const text = await extractTextFromFile(file);

    if (!text || text.trim().length === 0) {
      return NextResponse.json(
        { error: 'Tidak dapat mengekstrak teks dari file ini.' },
        { status: 400 }
      );
    }

    const reviewResult = await analyzeCV(text);

    return NextResponse.json({ success: true, data: reviewResult });
  } catch (error) {
    return NextResponse.json(
      { error: error.message || 'Terjadi kesalahan pada server.' },
      { status: 500 }
    );
  }
}
