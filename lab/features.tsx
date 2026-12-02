"use client";

import { createContext, useContext } from "react";
import { featuresOf, type FeatureName } from "./versions";

const Features = createContext<ReadonlySet<FeatureName>>(new Set());

export function FeaturesProvider({ version, children }: { version?: string; children: React.ReactNode }) {
  return <Features.Provider value={featuresOf(version)}>{children}</Features.Provider>;
}

// useFeatures is the whole set: the till's root writes it into data-f, so CSS
// can be gated the same way markup is.
export function useFeatures(): ReadonlySet<FeatureName> {
  return useContext(Features);
}

export function useFeature(name: FeatureName): boolean {
  return useContext(Features).has(name);
}

// Feature renders its children only in versions that have the feature.
export function Feature({ name, children }: { name: FeatureName; children: React.ReactNode }) {
  return useFeature(name) ? <>{children}</> : null;
}
