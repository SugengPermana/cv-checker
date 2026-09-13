import mammoth from "mammoth";

async function extractPdfText(buffer) {
  const { extractText, getDocumentProxy } = await import("unpdf");
  const data = new Uint8Array(buffer);
  const pdf = await getDocumentProxy(data);

  try {
    const { text } = await extractText(pdf, { mergePages: true });
    return typeof text === "string" ? text : (text || []).join("\n");
  } finally {
    if (pdf && typeof pdf.destroy === "function") {
      await pdf.destroy();
    }
  }
}

export async function extractTextFromFile(file) {
  const buffer = Buffer.from(await file.arrayBuffer());

  const type = file.type;
  const fileName = (file.name || "").toLowerCase();

  // PDF — unpdf serverless PDF.js (no canvas / DOMMatrix / pdf-parse)
  if (type === "application/pdf" || fileName.endsWith(".pdf")) {
    try {
      return await extractPdfText(buffer);
    } catch (error) {
      throw new Error(
        error?.message ||
          "Gagal mengekstrak teks dari file PDF. Pastikan file tidak rusak."
      );
    }
  }

  // DOCX
  if (
    type ===
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
    fileName.endsWith(".docx")
  ) {
    const result = await mammoth.extractRawText({ buffer });
    return result.value;
  }

  throw new Error(
    "Format file tidak didukung. Harap unggah PDF atau DOCX."
  );
}
