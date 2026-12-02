export type Palette = "sage" | "lavender" | "ocean" | "stone";
export type Mode = "light" | "dark";

const PALETTES: { id: Palette; label: string }[] = [
  { id: "sage", label: "Sage" },
  { id: "lavender", label: "Lavender" },
  { id: "ocean", label: "Ocean" },
  { id: "stone", label: "Stone" },
];

type Props = {
  palette: Palette;
  mode: Mode;
  onPalette: (p: Palette) => void;
  onMode: (m: Mode) => void;
};

// v29 · four palettes and a dark mode. Each is a block of variables in
// themes.css: nothing in a component knows which theme is on.
export function ThemePanel({ palette, mode, onPalette, onMode }: Props) {
  return (
    <div className="theme-panel" role="group" aria-label="Theme">
      <small>Theme</small>
      {PALETTES.map((p) => (
        <button
          key={p.id}
          type="button"
          role="radio"
          aria-checked={p.id === palette}
          aria-label={p.label}
          className={`palette-dot palette-${p.id}`}
          onClick={() => onPalette(p.id)}
        />
      ))}
      <button
        type="button"
        role="switch"
        aria-checked={mode === "dark"}
        aria-label="Dark mode"
        className="mode-toggle"
        onClick={() => onMode(mode === "dark" ? "light" : "dark")}
      >
        <span className="knob" />
      </button>
    </div>
  );
}
