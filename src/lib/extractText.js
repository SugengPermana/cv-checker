import mammoth from 'mammoth';
import { PDFParse } from 'pdf-parse';

export async function extractTextFromFile(file) {
  const buffer = Buffer.from(await file.arrayBuffer());

  const type = file.type;
  const fileName = file.name.toLowerCase();

  // PDF
  if (type === 'application/pdf' || fileName.endsWith('.pdf')) {
    const parser = new PDFParse({
      data: buffer,
    });

    try {
      const result = await parser.getText();
      return result.text;
    } finally {
      await parser.destroy();
    }
  }

  // DOCX
  if (
    type ===
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
    fileName.endsWith('.docx')
  ) {
    const result = await mammoth.extractRawText({ buffer });
    return result.value;
  }

  throw new Error(
    'Format file tidak didukung. Harap unggah PDF atau DOCX.'
  );
}