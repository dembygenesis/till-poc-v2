import Link from "next/link";
import { VERSIONS } from "./versions";

// The panel lists every version, newest first. The open one shows what changed,
// why, and what to check before moving on.
export function VersionPanel({ current }: { current?: string }) {
  const open = VERSIONS.find((v) => v.id === current);
  return (
    <nav className="lab-panel" aria-label="Versions">
      <header>
        Versions <span>{VERSIONS.length}</span>
      </header>
      {VERSIONS.length === 0 && <p className="lab-empty">No versions yet. Lesson 1 adds the first.</p>}
      <ol>
        {[...VERSIONS].reverse().map((v) => (
          <li key={v.id} aria-current={v.id === current ? "true" : undefined}>
            <Link href={`/?v=${v.id}`}>
              <b>{v.id}</b> {v.title}
            </Link>
            {v.id === open?.id && (
              <div className="lab-detail">
                <p>{v.what}</p>
                <p>
                  <i>Why:</i> {v.why}
                </p>
                <ul>
                  {v.check.map((c) => (
                    <li key={c}>☐ {c}</li>
                  ))}
                </ul>
              </div>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
