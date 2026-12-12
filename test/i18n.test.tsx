// Magnifier Loupe in the interface's language (Safelight 3.2.11, #326). Its
// text is keyed by the English: the buttons and the loupe read it through
// api.i18n, and what it registers (the shortcuts' names) Safelight translates
// under the same keys. Every locale file translates every key the extension
// shows.

import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import manifest from "../safelight.json";
import { activate, deactivate } from "../src/index";
import { Lens } from "../src/Lens";
import { React } from "../src/rt";
import { DevelopLoupeButton, LibraryLoupeButton } from "../src/Toolbar";
import { fakeApi, type FakeLanguage, type Rig } from "./support/fake-api";

const LOCALES = join(dirname(fileURLToPath(import.meta.url)), "..", "locales");
const locale = (code: string): Record<string, string> => JSON.parse(readFileSync(join(LOCALES, `${code}.json`), "utf8"));
const placeholders = (text: string) => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

afterEach(() => {
  cleanup();
  deactivate();
});

function start(language: FakeLanguage = {}): Rig {
  const rig = fakeApi(language);
  activate(rig.api);
  return rig;
}

function renderAll(): void {
  render(<DevelopLoupeButton />);
  render(<LibraryLoupeButton />);
  render(
    <Lens
      diameter={200}
      magnification={2}
      parked
      lensRef={React.createRef<HTMLDivElement>()}
      canvasRef={React.createRef<HTMLCanvasElement>()}
      onDrag={() => {}}
    />,
  );
}

/** Every key the extension shows: its name, its shortcuts' names, and what
 *  its buttons and loupe ask for, with the shortcuts bound and unbound. */
function shownKeys(): Set<string> {
  const rig = start();
  const keys = new Set<string>([manifest.name, ...rig.keys.map((k) => k.label)]);
  renderAll();
  cleanup();
  rig.keys.length = 0;
  renderAll();
  for (const k of rig.i18nKeys) keys.add(k);
  return keys;
}

describe("Magnifier Loupe in other languages", () => {
  it("declares the languages it ships, and needs the Safelight that reads them", () => {
    const files = readdirSync(LOCALES).map((f) => f.replace(/\.json$/, "")).sort();
    expect([...manifest.languages.available].sort()).toEqual(files);
    expect(manifest.minAppVersion).toBe("3.2.11");
  });

  it("translates every key it shows, in every language, with the same placeholders", () => {
    const keys = [...shownKeys()].sort();
    for (const code of manifest.languages.available) {
      const table = locale(code);
      expect(keys.filter((k) => !(k in table)), `${code} is missing`).toEqual([]);
      expect(Object.keys(table).filter((k) => !keys.includes(k)), `${code} has unused`).toEqual([]);
      for (const k of keys) expect(placeholders(table[k]), `${code} ${k}`).toEqual(placeholders(k));
    }
  });

  it("names the Loupe button and its tooltip in the language in use", () => {
    const de = locale("de");
    start({ language: "de", messages: de });
    render(<LibraryLoupeButton />);
    const button = screen.getByRole("button", { name: de["Toggle magnifier loupe"] });
    expect(button.textContent).toBe(de.Loupe);
    expect(button.title.split("\n")).toEqual([
      de["Magnifier loupe ({key}): a closer look at the photo under the pointer"].replace("{key}", "`"),
      de["Magnification: Alt+wheel, {more} and {less}"].replace("{more}", "Alt+=").replace("{less}", "Alt+-"),
      de["Size: Shift+wheel"],
      de["Park it where it is ({key}), then drag its ring to move it"].replace("{key}", "Shift+`"),
    ]);
  });
});
