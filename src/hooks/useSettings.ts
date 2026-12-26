"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import type { AppSettings, CustomProviderConfig } from "@/lib/providers/types";
import { getProvider, resolveModelId } from "@/lib/providers/registry";
import { loadSettings, saveSettings } from "@/lib/storage/settings";
import { settingsExternalStore } from "@/lib/storage/external-store";
import { subscribeStorage } from "@/lib/storage/subscribe";

export function useSettings() {
  const stored = useSyncExternalStore(
    subscribeStorage,
    settingsExternalStore.getSnapshot,
    settingsExternalStore.getServerSnapshot,
  );

  const settings = useMemo(() => {
    const customProviders = stored.customProviders ?? [];
    const provider = getProvider(stored.lastProviderId, customProviders);
    return {
      ...stored,
      customProviders,
      lastModelId: resolveModelId(provider, stored.lastModelId),
    };
  }, [stored]);

  const persist = useCallback((next: AppSettings) => {
    saveSettings(next);
  }, []);

  const setTheme = useCallback(
    (theme: AppSettings["theme"]) => {
      persist({ ...loadSettings(), theme });
    },
    [persist],
  );

  const setLastProvider = useCallback(
    (providerId: string, modelId: string) => {
      const current = loadSettings();
      persist({
        ...current,
        lastProviderId: providerId,
        lastModelId: modelId,
      });
    },
    [persist],
  );

  const addCustomProvider = useCallback(
    (provider: CustomProviderConfig) => {
      const current = loadSettings();
      persist({
        ...current,
        customProviders: [...current.customProviders, provider],
      });
    },
    [persist],
  );

  const removeCustomProvider = useCallback(
    (id: string) => {
      const current = loadSettings();
      persist({
        ...current,
        customProviders: current.customProviders.filter((p) => p.id !== id),
      });
    },
    [persist],
  );

  const setCustomInstructions = useCallback(
    (customInstructions: string) => {
      persist({ ...loadSettings(), customInstructions });
    },
    [persist],
  );

  return {
    settings,
    setTheme,
    setLastProvider,
    setCustomInstructions,
    addCustomProvider,
    removeCustomProvider,
    persist,
  };
}
