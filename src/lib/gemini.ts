import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ 
  apiKey: process.env.GEMINI_API_KEY || "" 
});

export const solveQuestion = async (content: string, fileData?: string, mimeType: string = "image/jpeg") => {
  const model = ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: fileData 
      ? [{ parts: [{ text: `Lütfen bu dökümanda/görseldeki soruyu veya içeriği detaylıca, adım adım açıkla ve analiz et: ${content}` }, { inlineData: { data: fileData, mimeType: mimeType } }] }]
      : [{ parts: [{ text: `Lütfen bu soruyu detaylıca, adım adım açıkla ve çöz: ${content}` }] }],
    config: {
      systemInstruction: "Sen profesyonel bir eğitim asistanısın. Soruları çözerken veya dökümanları analiz ederken sadece sonucu vermekle kalma, konuyu öğretmeye çalış. PDF veya döküman gelirse içeriği tam analiz et. Türkçe cevap ver.",
    }
  });

  const response = await model;
  return response.text;
};

export const explainLesson = async (topic: string) => {
  const model = ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [{ parts: [{ text: `${topic} konusunu bana bir öğrencinin anlayabileceği şekilde, örneklerle ve basitçe anlat.` }] }],
    config: {
      systemInstruction: "Sen harika bir öğretmensin. Karmaşık konuları basitleştirerek anlatırsın. Açıklamalarını maddeler halinde ve net yap. Türkçe cevap ver.",
    }
  });

  const response = await model;
  return response.text;
};

export const createQuizFromContext = async (context: string) => {
  const model = ai.models.generateContent({
    model: "gemini-1.5-flash",
    contents: [{ parts: [{ text: `Aşağıdaki konu anlatımına dayanarak 3 tane çoktan seçmeli soru hazırla. Her soru için şıklar olsun ve sonunda doğru cevabı belirt. Format şu şekilde olsun: 
    1. Soru Metni
    A) Şık
    B) Şık
    C) Şık
    D) Şık
    Doğru Cevap: [A/B/C/D]

    Konu Anlatımı: ${context}` }] }],
    config: {
      systemInstruction: "Sen bir öğretmensin. Verilen metne göre öğrencilerin bilgisini test etmek için sorular hazırlarsın. Türkçe cevap ver.",
    }
  });

  const response = await model;
  return response.text;
};
