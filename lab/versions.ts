// Every version of the till, oldest first. A version extends the one before it
// and adds features; it never edits an older version, so every step stays one
// click away in the panel.
//
// To add a version: add its features to FEATURES, add an entry at the end of
// VERSIONS, and gate the new markup or CSS on those features.

export const FEATURES = {} as const;

export type FeatureName = keyof typeof FEATURES;

export type Version = {
  id: string;
  extends?: string;
  add: FeatureName[];
  title: string;
  what: string;
  why: string;
  check: string[];
};

export const VERSIONS: Version[] = [];

export function latest(): string | undefined {
  return VERSIONS.at(-1)?.id;
}

// The features a version has: its own plus every version it extends.
export function featuresOf(id: string | undefined): Set<FeatureName> {
  const out = new Set<FeatureName>();
  let v = VERSIONS.find((x) => x.id === id);
  while (v) {
    v.add.forEach((f) => out.add(f));
    v = VERSIONS.find((x) => x.id === v!.extends);
  }
  return out;
}
