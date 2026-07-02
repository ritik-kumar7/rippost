import { useState } from 'react';

export default function useGemini() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const generate = async (prompt, systemInstruction = '', options = {}) => {
    setLoading(true);
    setError(null);

    const apiKey = import.meta.env.VITE_GEMINI_APIKEY;
    if (!apiKey) {
      const err = 'Gemini API Key is missing. Please add VITE_GEMINI_APIKEY in your .env file.';
      setError(err);
      setLoading(false);
      throw new Error(err);
    }

    // Default model to gemini-1.5-flash which is widely stable, 
    // but allow model overriding (e.g. gemini-2.0-flash-lite, gemini-2.5-flash)
    const model = options.model || 'gemini-2.5-flash-lite';
    const temperature = options.temperature !== undefined ? options.temperature : 0.7;
    const maxTokens = options.maxTokens || 2048;

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

    const body = {
      contents: [
        {
          parts: [
            {
              text: prompt
            }
          ]
        }
      ],
      generationConfig: {
        temperature: temperature,
        maxOutputTokens: maxTokens
      }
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

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData?.error?.message ||
          `API returned status ${response.status}. Make sure the model '${model}' is supported and your key is active.`
        );
      }

      const data = await response.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;

      if (!text) {
        throw new Error('No content returned from Gemini API.');
      }

      setLoading(false);
      return text;
    } catch (err) {
      console.error('Gemini API Error:', err);
      setError(err.message || 'An unknown error occurred while calling the Gemini API.');
      setLoading(false);
      throw err;
    }
  };

  return { generate, loading, error };
}
