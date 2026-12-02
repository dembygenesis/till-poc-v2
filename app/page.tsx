import { FeaturesProvider } from "@/lab/features";
import { VersionPanel } from "@/lab/VersionPanel";
import { latest } from "@/lab/versions";
import { Till } from "@/till/Till";

// ?v=v04 shows version v04; no ?v shows the latest.
export default async function Page({ searchParams }: { searchParams: Promise<{ v?: string }> }) {
  const version = (await searchParams).v ?? latest();
  return (
    <div className="lab">
      <div className="lab-stage">
        <FeaturesProvider version={version}>
          <Till />
        </FeaturesProvider>
      </div>
      <VersionPanel current={version} />
    </div>
  );
}
