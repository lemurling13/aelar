import { SettingsStore } from '../db/storage.js';

export const GeminiApi = {
  async generateContent(prompt, systemInstruction = '') {
    const apiKey = SettingsStore.getGeminiApiKey();
    if (!apiKey) {
      throw new Error('Gemini API Key is missing. Please configure it in Settings.');
    }
    
    const modelName = SettingsStore.getGeminiModel();
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`;
    
    const body = {
      contents: [
        {
          parts: [
            {
              text: prompt
            }
          ]
        }
      ]
    };
    
    if (systemInstruction) {
      body.systemInstruction = {
        parts: [
          {
            text: systemInstruction
          }
        ]
      };
    }
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(body)
    });
    
    if (!response.ok) {
      const errText = await response.text();
      let errMsg = `API call failed: ${response.status}`;
      try {
        const errJson = JSON.parse(errText);
        if (errJson.error && errJson.error.message) {
          errMsg = errJson.error.message;
        }
      } catch (e) {}
      throw new Error(errMsg);
    }
    
    const data = await response.json();
    try {
      return data.candidates[0].content.parts[0].text;
    } catch (e) {
      console.error('Invalid response format:', data);
      throw new Error('Failed to parse Gemini response.');
    }
  }
};
