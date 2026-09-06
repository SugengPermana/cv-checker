import express from 'express';
import cors from 'cors';
import multer from 'multer';
import dotenv from 'dotenv';
import { extractTextFromFile } from './src/lib/extractText.js';
import { analyzeCV } from './src/lib/geminiPrompt.js';

// Setup environment variables
dotenv.config({ path: '.env.local' });
dotenv.config(); // fallback to .env if exists

const app = express();
const port = process.env.PORT || 5000;

// Setup middlewares
app.use(cors());
app.use(express.json());

// Setup multer for file upload (memory storage)
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
});

// Helper function to simulate a File object from multer buffer since extractTextFromFile expects it
function createSimulatedFile(multerFile) {
  return {
    arrayBuffer: async () => {
      // Create an ArrayBuffer copy of the Node.js Buffer
      const arrayBuffer = new ArrayBuffer(multerFile.buffer.length);
      const view = new Uint8Array(arrayBuffer);
      for (let i = 0; i < multerFile.buffer.length; ++i) {
        view[i] = multerFile.buffer[i];
      }
      return arrayBuffer;
    },
    type: multerFile.mimetype,
    name: multerFile.originalname,
  };
}

// API endpoint
app.post('/api/review', upload.single('file'), async (req, res) => {
  try {
    const file = req.file;

    if (!file) {
      return res.status(400).json({ error: 'File CV tidak ditemukan.' });
    }

    // Convert multer file to format expected by extractTextFromFile
    const simulatedFile = createSimulatedFile(file);
    let text = '';

    try {
      text = await extractTextFromFile(simulatedFile);
    } catch (extractError) {
      return res.status(400).json({ error: extractError.message || 'Gagal mengekstrak teks dari file. Pastikan format file PDF atau DOCX.' });
    }

    if (!text || text.trim().length === 0) {
      return res.status(400).json({ error: 'Tidak dapat mengekstrak teks dari file ini. File mungkin kosong atau berisi gambar tanpa teks.' });
    }

    // Keyword detection for CV / Resume
    // const textLower = text.toLowerCase();
//     const keywords = [
//   'cv',
//   'resume',
//   'curriculum vitae',
//   'profil',
//   'profile',
//   'pengalaman kerja',
//   'work experience',
//   'education',
//   'pendidikan',
//   'skills',
//   'kemampuan',
//   'kontak',
//   'contact',
// ];
    // const hasKeyword = keywords.some(kw => textLower.includes(kw));

    // if (!hasKeyword) {
    //   return res.status(400).json({ error: 'Dokumen tidak terdeteksi sebagai CV atau Resume. Pastikan file yang diunggah adalah riwayat hidup Anda.' });
    // }

    // Process with Gemini AI
    try {
      const reviewResult = await analyzeCV(text);
      return res.status(200).json({ success: true, data: reviewResult });
    } catch (aiError) {
      console.error('Gemini AI Error:', aiError);
      return res.status(500).json({ error: 'Terjadi kesalahan saat memproses data dengan AI. Silakan coba lagi.' });
    }

  } catch (error) {
    console.error('Server Error:', error);
    return res.status(500).json({ error: error.message || 'Terjadi kesalahan internal pada server.' });
  }
});

app.listen(port, () => {
  console.log(`Backend Express server running on port ${port}`);
});
