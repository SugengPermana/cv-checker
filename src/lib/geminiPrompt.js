import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function analyzeCV(cvText) {

  const model = genAI.getGenerativeModel({ model: 'gemini-3.5-flash' });

  const prompt = `Kamu adalah seorang Senior HR Recruiter & Expert Resume Reviewer berpengalaman. Analisis teks CV berikut dan berikan umpan balik yang jujur, konstruktif, dan mendalam dalam bahasa Indonesia. Format respons HARUS berupa JSON murni tanpa markdown formatting dengan struktur berikut: {"overall_score": 0-100, "ats_score": 0-100, "strengths": ["string"], "weaknesses": ["string"], "rewrite_suggestions": [{"original": "string", "suggested": "string", "reason": "string"}], "summary": "string"}. Teks CV:\n${cvText}`;

  const result = await model.generateContent(prompt);
  const responseText = result.response.text().trim();
  
  const cleanedText = responseText.replace(/^```json\s*/i, '').replace(/\s*```$/, '');
  
  try {
    return JSON.parse(cleanedText);
  } catch (err) {
    throw new Error('Gagal memproses hasil dari Gemini AI. Respons tidak berupa JSON yang valid.');
  }
}
