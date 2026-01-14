import axios from "axios";

// Read from frontend/public/secrets.js (local-only, ignored by Git)
const TRANSLATOR_KEY = window.APP_SECRETS?.AZURE_TRANSLATOR_KEY || "";
const TRANSLATOR_ENDPOINT =
  window.APP_SECRETS?.AZURE_TRANSLATOR_ENDPOINT ||
  "https://api.cognitive.microsofttranslator.com";
const REGION = window.APP_SECRETS?.AZURE_TRANSLATOR_REGION || "australiaeast";

export async function translateText(text, targetLang) {
  // If key missing, return original text so app doesn’t crash
  if (!TRANSLATOR_KEY) {
    console.warn("Missing AZURE_TRANSLATOR_KEY in frontend/public/secrets.js");
    return text;
  }

  try {
    const response = await axios({
      method: "post",
      url: `${TRANSLATOR_ENDPOINT}/translate`,
      params: {
        "api-version": "3.0",
        to: targetLang,
      },
      headers: {
        "Ocp-Apim-Subscription-Key": TRANSLATOR_KEY,
        "Ocp-Apim-Subscription-Region": REGION,
        "Content-Type": "application/json",
      },
      data: [{ text }],
    });

    return response.data?.[0]?.translations?.[0]?.text ?? text;
  } catch (error) {
    console.error("Translation failed:", error);
    return text;
  }
}
