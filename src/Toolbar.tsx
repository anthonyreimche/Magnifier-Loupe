// The Loupe toggles: the kit's status-bar button in Develop, beside Assess and
// Proof, and its toolbar button in Library. Each names the shortcuts in its
// tooltip.

import { LESS_ACTION, MORE_ACTION, PARK_ACTION, TOGGLE_ACTION } from "./ids";
import { React, api } from "./rt";
import { loupeStore } from "./state";

function tooltip(): string {
  const combo = (id: string) => api.keybindings.getBinding(id);
  const toggle = combo(TOGGLE_ACTION);
  const park = combo(PARK_ACTION);
  const more = combo(MORE_ACTION);
  const less = combo(LESS_ACTION);
  const lines = [
    `Magnifier loupe${toggle ? ` (${toggle})` : ""}: a closer look at the photo under the pointer`,
    `Magnification: Alt+wheel${more && less ? `, ${more} and ${less}` : ""}`,
    "Size: Shift+wheel",
    `Park it where it is${park ? ` (${park})` : ""}, then drag its ring to move it`,
  ];
  return lines.join("\n");
}

export function DevelopLoupeButton() {
  const on = loupeStore()((s) => s.on);
  const toggle = loupeStore()((s) => s.toggle);
  const { StatusButton } = api.ui;
  return (
    <StatusButton onClick={toggle} title={tooltip()} aria-label="Toggle magnifier loupe" pressed={on}>
      Loupe
    </StatusButton>
  );
}

export function LibraryLoupeButton() {
  const on = loupeStore()((s) => s.on);
  const toggle = loupeStore()((s) => s.toggle);
  const { ToolbarButton } = api.ui;
  return (
    <ToolbarButton onClick={toggle} title={tooltip()} aria-label="Toggle magnifier loupe" active={on}>
      Loupe
    </ToolbarButton>
  );
}
