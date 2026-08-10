import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

const getDirname = () => {
  if (typeof __dirname !== 'undefined') return __dirname;
  if (typeof import.meta !== 'undefined' && import.meta.url) {
    return path.dirname(fileURLToPath(import.meta.url));
  }
  return process.cwd();
};

const currentDir = getDirname();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Helper to initialize Gemini safely
  function getGeminiClient() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      return null;
    }
    return new GoogleGenAI({ apiKey });
  }

  // Health check endpoint
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // API endpoint for Marathi AI Guru Chat / Doubt Solver
  app.post('/api/gemini/chat', async (req, res) => {
    try {
      const { message, grade, topic } = req.body;
      const ai = getGeminiClient();

      if (!ai) {
        // High quality fallback answer generator when API key is not configured
        return res.json({
          reply: `[टीप: API की कॉन्फिगर केली नाही - प्रात्यक्षिक उत्तर]\n\nतुमचा प्रश्न: "${message}"\n\nइयत्ता ${grade || '१०'}वी मराठी विषय सल्ला:\n• मराठी व्याकरण व साहित्यात संकल्पना स्पष्ट असणे आवश्यक आहे.\n• उदा. समास किंवा प्रयोगात मुख्य नियम लक्षात ठेवा - कर्त्याला प्रत्यय असेल तर तो भावे किंवा कर्मणी प्रयोग असू शकतो.\n• अधिक सरावासाठी ज्ञानसरिता मधील प्रश्नसंच आणि ऑडिओ धडे अभ्यासा!`
        });
      }

      const prompt = `You are "मराठी गुरु" (Marathi Guru), a friendly, expert Marathi language teacher for 9th and 10th standard students in Maharashtra State Board (SSC). 
Grade: Class ${grade || 10}
Topic Context: ${topic || 'General Marathi Literature & Grammar'}
Student's Query: "${message}"

Instructions:
1. Answer clearly in warm, simple Devnagari Marathi (you may include English explanations or translations in brackets where helpful).
2. Use bullet points or examples for clarity.
3. Keep the tone encouraging, educational, and tailored to SSC Maharashtra Board syllabus standards.
4. If asking about grammar (Samas, Prayog, Alankar, Shabdasiddhi, Sentence types), give rules with 2 clear examples.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      res.json({ reply: response.text || 'क्षमस्व, उत्तर मिळण्यात अडचण आली.' });
    } catch (err: any) {
      console.error('Gemini chat error:', err);
      res.status(500).json({ error: 'शिक्षकाशी संपर्क साधण्यात त्रुटी आली.' });
    }
  });

  // API endpoint for Sentence Analysis (प्रकार, प्रयोग, समास, अलंकार विश्लेषक)
  app.post('/api/gemini/analyze', async (req, res) => {
    try {
      const { sentence } = req.body;
      const ai = getGeminiClient();

      if (!sentence) {
        return res.status(400).json({ error: 'कृपया वाक्य प्रविष्ट करा.' });
      }

      if (!ai) {
        return res.json({
          sentence,
          analysis: {
            sentenceType: "विधानार्थी वाक्य (Simple Statement)",
            prayog: "कर्तरी किंवा कर्मणी प्रयोग",
            samasKeywords: "सामासिक शब्द विश्लेषित",
            alankar: "उपमा / रूपक अलंकार संभाव्यता",
            explanation: "वाक्यातील कर्ता, कर्म आणि क्रियापद यांच्या संबंधावरून प्रयोग ठरवला जातो. उदा. कर्त्याला प्रत्यय नसून क्रियापद कर्त्याप्रमाणे बदलते म्हणून हा कर्तरी प्रयोग असू शकतो."
          }
        });
      }

      const prompt = `Analyze the following Marathi sentence for a Class 9/10 Maharashtra Board student:
Sentence: "${sentence}"

Provide a structured JSON output with:
1. sentenceType: Type of sentence (e.g., विधानार्थी, प्रश्नार्थी, आज्ञार्थी, उद्गारार्थी, केवल, मिश्र, संयुक्त)
2. prayog: Prayog identified (e.g., कर्तरी प्रयोग, कर्मणी प्रयोग, भावे प्रयोग) with brief reason
3. samasKeywords: Any compound word (सामासिक शब्द) and its Samas type if present
4. alankar: Any figure of speech (अलंकार - उपमा, उत्प्रेक्षा, रूपक, चेतनगुणोक्ती etc.) if present
5. explanation: Step-by-step breakdown explanation in Marathi for a student.

Return ONLY raw JSON with keys: sentenceType, prayog, samasKeywords, alankar, explanation.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      let text = response.text || '{}';
      text = text.replace(/```json/g, '').replace(/```/g, '').trim();
      
      try {
        const parsed = JSON.parse(text);
        res.json({ sentence, analysis: parsed });
      } catch {
        res.json({
          sentence,
          analysis: {
            sentenceType: "विशिष्ट वाक्यप्रकार",
            prayog: "वाक्य विश्लेषण तयार",
            samasKeywords: "-",
            alankar: "-",
            explanation: response.text
          }
        });
      }
    } catch (err: any) {
      console.error('Gemini analyze error:', err);
      res.status(500).json({ error: 'विश्लेषण करण्यात त्रुटी आली.' });
    }
  });

  // API endpoint for generating dynamic custom quiz questions
  app.post('/api/gemini/quiz', async (req, res) => {
    try {
      const { topic, grade, count = 3 } = req.body;
      const ai = getGeminiClient();

      if (!ai) {
        return res.json({
          questions: [
            {
              id: "dyn_1",
              question: `'अंकिला मी दास तुझा' या अभंगाची रचना कोणी केली आहे?`,
              options: ["संत नामदेव", "संत तुकाराम", "संत एकनाथ", "संत ज्ञानेश्वर"],
              correctIndex: 0,
              explanation: "हा अभंग संत नामदेव महाराज यांचा आहे."
            },
            {
              id: "dyn_2",
              question: `'राजवाडा' या शब्दाचा समास ओळखा.`,
              options: ["अव्ययीभाव समास", "तत्पुरुष समास (षष्ठी)", "द्वंद्व समास", "बहुव्रीही समास"],
              correctIndex: 1,
              explanation: "राजाचा वाडा = षष्ठी तत्पुरुष समास."
            }
          ]
        });
      }

      const prompt = `Generate ${count} multiple choice quiz questions in Marathi for Class ${grade || 10} Maharashtra State Board Marathi syllabus on the topic: "${topic || 'मराठी व्याकरण'}".
Format requirement: Return ONLY a strict JSON array of objects with keys:
- id: string
- question: string in Devnagari Marathi
- options: array of 4 strings in Devnagari Marathi
- correctIndex: integer (0 to 3)
- explanation: brief explanation string in Devnagari Marathi`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      let text = response.text || '[]';
      text = text.replace(/```json/g, '').replace(/```/g, '').trim();
      const questions = JSON.parse(text);

      res.json({ questions });
    } catch (err: any) {
      console.error('Gemini quiz error:', err);
      res.status(500).json({ error: 'प्रश्नसंच तयार करण्यात त्रुटी आली.' });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
