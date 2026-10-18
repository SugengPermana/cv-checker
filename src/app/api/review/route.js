import { NextResponse } from "next/server";
import { extractTextFromFile } from "@/lib/extractText";
import { analyzeCV } from "@/lib/geminiPrompt";

export const runtime = "nodejs";
export const maxDuration = 60;

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || typeof file === "string" || typeof file.arrayBuffer !== "function") {
      return NextResponse.json(
        { error: "File CV tidak ditemukan." },
        { status: 400 }
      );
    }

    if (typeof file.size === "number" && file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "Ukuran file melebihi batas maksimal 5MB." },
        { status: 400 }
      );
    }

    let text = "";

    try {
      text = await extractTextFromFile(file);
    } catch (extractError) {
      return NextResponse.json(
        {
          error:
            extractError.message ||
            "Gagal mengekstrak teks dari file. Pastikan format file PDF atau DOCX.",
        },
        { status: 400 }
      );
    }

    if (!text || text.trim().length === 0) {
      return NextResponse.json(
        {
          error:
            "Tidak dapat mengekstrak teks dari file ini. File mungkin kosong atau berisi gambar tanpa teks.",
        },
        { status: 400 }
      );
    }

    try {
      const reviewResult = await analyzeCV(text);
      return NextResponse.json({ success: true, data: reviewResult });
    } catch (aiError) {
      console.error("Gemini AI Error:", aiError);
      const isHighDemand =
        aiError.message?.includes("503") ||
        aiError.message?.includes("high demand") ||
        aiError.message?.includes("UNAVAILABLE");

      return NextResponse.json(
        {
          error: isHighDemand
            ? "Server AI sedang mengalami lonjakan trafik sementara (503 High Demand). Silakan klik 'Upload Ulang CV' atau coba beberapa saat lagi."
            : aiError.message || "Terjadi kesalahan saat memproses data dengan AI. Silahkan coba lagi.",
        },
        { status: isHighDemand ? 503 : 500 }
      );
    }
  } catch (error) {
    console.error("Server Error:", error);
    return NextResponse.json(
      { error: error.message || "Terjadi kesalahan internal pada server." },
      { status: 500 }
    );
  }
}
