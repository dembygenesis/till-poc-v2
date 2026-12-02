import { render } from "@testing-library/react";
import { FeaturesProvider } from "@/lab/features";
import { Till } from "@/till/Till";

// renderVersion renders the till exactly as version id looks: every lesson's
// tests name the version they check, so old versions are checked forever.
export function renderVersion(id: string) {
  return render(
    <FeaturesProvider version={id}>
      <Till />
    </FeaturesProvider>,
  );
}
