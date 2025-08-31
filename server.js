import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const API_KEY = "AIzaSyCkvItgPgwyDnXr0RwUw59Tth0XomS4dOs";

app.post("/ask", async (req, res) => {
  const userInput = req.body.input;

  try {
    const prompt = `
Kullanıcının aşağıdaki metni bir rüya olarak kabul et ve yorumla:
"${userInput}"
Cevabını Türkçe ver ve rüya yorumlama şeklinde detaylı şekilde açıklama yap.
`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }]
        })
      }
    );

    if (!response.ok) {
      const text = await response.text();
      throw new Error("Google API Hatası: " + response.status + " " + text);
    }

    const data = await response.json();

    res.json({ answer: data.candidates[0].content.parts[0].text });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => console.log("Server 3000 portunda çalışıyor"));
