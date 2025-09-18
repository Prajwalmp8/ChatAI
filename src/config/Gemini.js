// node --version # Should be >= 18
// npm install @google/generative-ai

import {
  GoogleGenerativeAI,
  HarmCategory,
  HarmBlockThreshold,
} from "@google/generative-ai";

// Use a valid model name. Check available models if unsure.
const MODEL_NAME = "gemini-1.5-flash"; // ✅ Replace with a valid model if needed
const API_KEY = "AIzaSyDSoJRn81F9-K9q34dFvYhQ4Rsys1QGNg8"; // 🔑 Replace with your actual API key

async function runChat(prompt) {
  try {
    const genAI = new GoogleGenerativeAI(API_KEY);

    // Get the generative model instance
    const model = genAI.getGenerativeModel({ model: MODEL_NAME });

    const generationConfig = {
      temperature: 0.9,
      topK: 1,
      topP: 1,
      maxOutputTokens: 2048,
    };

    const safetySettings = [
      {
        category: HarmCategory.HARM_CATEGORY_HARASSMENT,
        threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
      },
      {
        category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
        threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
      },
      {
        category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
        threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
      },
      {
        category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
        threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
      },
    ];

    const chat = model.startChat({
      generationConfig,
      safetySettings,
      history: [],
    });

    const result = await chat.sendMessage(prompt);
    const response = result.response;

    const text = response.text();
    console.log("AI Response:", text);
    return text;

  } catch (error) {
    console.error("Error running chat:", error);

    // Optionally, return an error message to the caller
    return "Sorry, the AI service is currently unavailable. Please try again later.";
  }
}

export default runChat;
