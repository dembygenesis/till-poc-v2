"use client";

import { Feature, useFeatures } from "@/lab/features";

// The till itself: what the learner builds, one version at a time. data-f holds
// the version's features, so CSS can be gated with [data-f~="name"].
export function Till() {
  const features = useFeatures();
  return (
    <main className="till" data-f={[...features].join(" ")}>
      <Feature name="page">
        <h1>Till</h1>
      </Feature>
    </main>
  );
}
