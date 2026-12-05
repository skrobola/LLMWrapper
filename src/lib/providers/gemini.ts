import type { ProviderDefinition } from "./types";
import { streamGemini } from "./google";

export const geminiProvider: ProviderDefinition = {
  id: "google",
  name: "Gemini",
  defaultModel: "gemini-3.8-flash",
  builtIn: true,
  models: [
    { id: "gemini-3.8-flash", label: "Gemini 3.8 Flash" },
    { id: "gemini-3.5-flash-lite", label: "Gemini 3.5 Flash-Lite" },
  ],
  streamChat: streamGemini,
};
