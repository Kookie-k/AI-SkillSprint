const API_VERSION = "v1beta";
const BASE_URL = `https://generativelanguage.googleapis.com/${API_VERSION}`;

let cachedModels = null;

const fallbackModels = [
  "models/gemini-2.5-flash",
  "models/gemini-2.5-flash-lite",
  "models/gemini-2.0-flash",
  "models/gemini-2.0-flash-lite",
  "models/gemini-flash-latest",
  "models/gemini-1.5-flash",
];

function getApiKey() {
  const key = process.env.GEMINI_API_KEY;

  if (!key) {
    throw new Error("GEMINI_API_KEY is missing from backend/.env");
  }

  return key;
}

function scoreModel(name) {
  const lower = name.toLowerCase();

  if (lower.includes("embedding") || lower.includes("vision") || lower.includes("tts")) return -100;
  if (lower.includes("3.5") && lower.includes("flash")) return 100;
  if (lower.includes("2.5") && lower.includes("flash")) return 90;
  if (lower.includes("2.0") && lower.includes("flash")) return 80;
  if (lower.includes("flash-latest")) return 70;
  if (lower.includes("1.5") && lower.includes("flash")) return 60;
  if (lower.includes("flash")) return 50;
  if (lower.includes("pro")) return 30;

  return 10;
}

async function listSupportedModels() {
  if (cachedModels) return cachedModels;

  const key = getApiKey();
  const response = await fetch(`${BASE_URL}/models?key=${key}`);
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error?.message || `Could not list Gemini models (${response.status})`);
  }

  const models = (data.models || [])
    .filter((model) => model.supportedGenerationMethods?.includes("generateContent"))
    .map((model) => model.name)
    .sort((a, b) => scoreModel(b) - scoreModel(a));

  cachedModels = models.length ? models : fallbackModels;
  return cachedModels;
}

function readResponseText(data) {
  const parts = data.candidates?.[0]?.content?.parts || [];
  const text = parts.map((part) => part.text || "").join("\n").trim();

  if (!text) {
    throw new Error("Gemini returned an empty response.");
  }

  return text;
}

async function generateWithModel(model, prompt) {
  const key = getApiKey();
  const response = await fetch(`${BASE_URL}/${model}:generateContent?key=${key}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }],
        },
      ],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 1400,
      },
    }),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message = data.error?.message || `Gemini request failed (${response.status})`;
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }

  return readResponseText(data);
}

async function askGemini(prompt) {
  let models;

  try {
    models = await listSupportedModels();
  } catch (error) {
    console.log(`Gemini model discovery failed: ${error.message}`);
    models = fallbackModels;
  }

  let lastError;

  for (const model of models) {
    try {
      console.log(`Trying Gemini model: ${model}`);
      const text = await generateWithModel(model, prompt);
      console.log(`Gemini success: ${model}`);
      return text;
    } catch (error) {
      console.log(`Gemini failed for ${model}: ${error.status || error.message}`);
      lastError = error;
    }
  }

  throw lastError || new Error("No Gemini model could generate a response.");
}

askGemini.listSupportedModels = listSupportedModels;

module.exports = askGemini;
