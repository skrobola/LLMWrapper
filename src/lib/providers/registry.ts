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

/** Remap retired xAI IDs to grok-4.3; leave every other model ID unchanged. */
export function resolveModelId(
  provider: ProviderDefinition | undefined,
  modelId: string,
): string {
  if (provider?.id === "xai" && RETIRED_XAI_MODELS.has(modelId)) {
    return provider.defaultModel;
  }
  return modelId;
}
