// The Loupe toggles: the kit's status-bar button in Develop, beside Assess and
// Proof, and its toolbar button in Library. Each names the shortcuts in its
// tooltip.

import { LESS_ACTION, MORE_ACTION, PARK_ACTION, TOGGLE_ACTION } from "./ids";
import { React, api } from "./rt";
import type { SafelightAPI } from "./safelight";
import { loupeStore } from "./state";

type Translate = ReturnType<SafelightAPI["i18n"]["useT"]>;

function tooltip(t: Translate): string {
  const combo = (id: string) => api.keybindings.getBinding(id);
  const toggle = combo(TOGGLE_ACTION);
  const park = combo(PARK_ACTION);
  const more = combo(MORE_ACTION);
  const less = combo(LESS_ACTION);
  const lines = [
    toggle
      ? t("Magnifier loupe ({key}): a closer look at the photo under the pointer", { key: toggle })
      : t("Magnifier loupe: a closer look at the photo under the pointer"),
    more && less ? t("Magnification: Alt+wheel, {more} and {less}", { more, less }) : t("Magnification: Alt+wheel"),
    t("Size: Shift+wheel"),
    park
      ? t("Park it where it is ({key}), then drag its ring to move it", { key: park })
      : t("Park it where it is, then drag its ring to move it"),
  ];
  return lines.join("\n");
}

export function DevelopLoupeButton() {
  const on = loupeStore()((s) => s.on);
  const toggle = loupeStore()((s) => s.toggle);
  const t = api.i18n.useT();
  const { StatusButton } = api.ui;
  return (
    <StatusButton onClick={toggle} title={tooltip(t)} aria-label={t("Toggle magnifier loupe")} pressed={on}>
      {t("Loupe")}
    </StatusButton>
  );
}

export function LibraryLoupeButton() {
  const on = loupeStore()((s) => s.on);
  const toggle = loupeStore()((s) => s.toggle);
  const t = api.i18n.useT();
  const { ToolbarButton } = api.ui;
  return (
    <ToolbarButton onClick={toggle} title={tooltip(t)} aria-label={t("Toggle magnifier loupe")} active={on}>
      {t("Loupe")}
    </ToolbarButton>
  );
}
