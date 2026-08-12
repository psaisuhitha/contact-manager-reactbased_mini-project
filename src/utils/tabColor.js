// Deterministic tab color per contact, based on the first letter
// of their name — mimics a physical alphabetical index-card divider.
const TAB_COLORS = ["#3A7D71", "#C98A3E", "#7D5BA6", "#2E6B9E", "#B2554A", "#4C8B5A"];

export function tabColorFor(name) {
  const code = name.trim().toUpperCase().charCodeAt(0) || 0;
  return TAB_COLORS[code % TAB_COLORS.length];
}
