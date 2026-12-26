import type { AppSettings } from "@/lib/providers/types";
import { getProvider, resolveModelId } from "@/lib/providers/registry";
import { readJson, writeJson } from "./client";
import { DEFAULT_SETTINGS, STORAGE_KEYS } from "./constants";
import { notifyStorage } from "./subscribe";

export function loadSettings(): AppSettings {
  const stored = readJson<Partial<AppSettings>>(STORAGE_KEYS.settings, {});
  const customProviders =
    stored.customProviders ?? DEFAULT_SETTINGS.customProviders;
  const lastProviderId =
    stored.lastProviderId ?? DEFAULT_SETTINGS.lastProviderId;
  const lastModelId = stored.lastModelId ?? DEFAULT_SETTINGS.lastModelId;
  const provider = getProvider(lastProviderId, customProviders);

  return {
    ...DEFAULT_SETTINGS,
    ...stored,
    lastProviderId,
    lastModelId: resolveModelId(provider, lastModelId),
    customProviders,
    customInstructions:
      stored.customInstructions ?? DEFAULT_SETTINGS.customInstructions,
  };
}

export function saveSettings(settings: AppSettings): void {
  writeJson(STORAGE_KEYS.settings, settings);
  notifyStorage();
}
