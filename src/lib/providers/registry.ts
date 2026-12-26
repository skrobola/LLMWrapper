import type { CustomProviderConfig, ProviderDefinition } from "./types";
import { openaiProvider } from "./openai";
import { claudeProvider } from "./claude";
import { geminiProvider } from "./gemini";
import { xaiProvider } from "./xai";
import { createCustomProviderAdapter } from "./custom";

const builtInProviders: ProviderDefinition[] = [
  xaiProvider,
  claudeProvider,
  openaiProvider,
  geminiProvider,
];

export function getBuiltInProviders(): ProviderDefinition[] {
  return builtInProviders;
}

export function resolveProviders(
  customProviders: CustomProviderConfig[] = [],
): ProviderDefinition[] {
  const custom = customProviders.map(createCustomProviderAdapter);
  return [...builtInProviders, ...custom];
}

export function getProvider(
  providerId: string,
  customProviders: CustomProviderConfig[] = [],
): ProviderDefinition | undefined {
  return resolveProviders(customProviders).find((p) => p.id === providerId);
}

const RETIRED_XAI_MODELS = new Set(["grok-4", "grok-4-0709"]);

/** Map a saved or requested model ID onto one the provider still lists. */
export function resolveModelId(
  provider: ProviderDefinition | undefined,
  modelId: string,
): string {
  if (!provider) return modelId;
  if (provider.id === "xai" && RETIRED_XAI_MODELS.has(modelId)) {
    return provider.defaultModel;
  }
  if (provider.models.some((model) => model.id === modelId)) {
    return modelId;
  }
  return provider.defaultModel;
}
