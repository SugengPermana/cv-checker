import mammoth from 'mammoth';

export async function extractTextFromFile(file) {
  const buffer = Buffer.from(await file.arrayBuffer());
  const type = file.type;
  const fileName = file.name.toLowerCase();

  if (type === 'application/pdf' || fileName.endsWith('.pdf')) {
    const pdf = (await import('pdf-parse')).default;
    const data = await pdf(buffer);
    return data.text;
  }

  if (
    type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
    fileName.endsWith('.docx')
  ) {
    const result = await mammoth.extractRawText({ buffer });
    return result.value;
  }

  throw new Error('Format file tidak didukung. Harap unggah PDF atau DOCX.');
}
