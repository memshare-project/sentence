import type {
  HighlightColorScheme,
  HighlightConfig,
  HighlightPresetId,
  HighlightStyleKind,
  PartOfSpeech,
  PartOfSpeechStyles,
  PreviewSentence,
} from "./types";

export type PartOfSpeechTone = {
  dot: string;
  dotBorder: string;
  pillFill: string;
  subtleFill: string;
  highlighter: string;
  stroke: string;
  classicBar: string;
};

export type PartOfSpeechMeta = {
  id: PartOfSpeech;
  label: string;
  light: PartOfSpeechTone;
  dark: PartOfSpeechTone;
};

export const PARTS_OF_SPEECH: readonly PartOfSpeechMeta[] = [
  {
    id: "noun",
    label: "Noun",
    light: {
      dot: "#E59B2C",
      dotBorder: "#B47416",
      pillFill: "#F2DEC0",
      subtleFill: "rgba(229, 155, 44, 0.16)",
      highlighter: "rgba(235, 179, 88, 0.36)",
      stroke: "#C7831E",
      classicBar: "#F6E06B",
    },
    dark: {
      dot: "#EFA93F",
      dotBorder: "#F7C873",
      pillFill: "rgba(239, 169, 63, 0.25)",
      subtleFill: "rgba(239, 169, 63, 0.16)",
      highlighter: "rgba(239, 169, 63, 0.34)",
      stroke: "#F0B14E",
      classicBar: "rgba(246, 220, 96, 0.42)",
    },
  },
  {
    id: "verb",
    label: "Verb",
    light: {
      dot: "#4888D6",
      dotBorder: "#2E64A8",
      pillFill: "#CEE1F6",
      subtleFill: "rgba(72, 136, 214, 0.15)",
      highlighter: "rgba(116, 175, 238, 0.35)",
      stroke: "#427AC2",
      classicBar: "#A5DF7E",
    },
    dark: {
      dot: "#65A3EE",
      dotBorder: "#96C4F8",
      pillFill: "rgba(101, 163, 238, 0.24)",
      subtleFill: "rgba(101, 163, 238, 0.16)",
      highlighter: "rgba(101, 163, 238, 0.34)",
      stroke: "#72AEF4",
      classicBar: "rgba(149, 217, 108, 0.38)",
    },
  },
  {
    id: "adjective",
    label: "Adjective",
    light: {
      dot: "#D95A7E",
      dotBorder: "#A93B5B",
      pillFill: "#F5D4DE",
      subtleFill: "rgba(217, 90, 126, 0.15)",
      highlighter: "rgba(232, 132, 161, 0.36)",
      stroke: "#C74E71",
      classicBar: "#F4B8C9",
    },
    dark: {
      dot: "#EA789A",
      dotBorder: "#F5A6BE",
      pillFill: "rgba(234, 120, 154, 0.24)",
      subtleFill: "rgba(234, 120, 154, 0.16)",
      highlighter: "rgba(234, 120, 154, 0.34)",
      stroke: "#EE86A6",
      classicBar: "rgba(241, 152, 178, 0.38)",
    },
  },
  {
    id: "adverb",
    label: "Adverb",
    light: {
      dot: "#8D5CC6",
      dotBorder: "#683C9C",
      pillFill: "#E4D7F4",
      subtleFill: "rgba(141, 92, 198, 0.15)",
      highlighter: "rgba(167, 126, 218, 0.36)",
      stroke: "#7E50B5",
      classicBar: "#D7B8F4",
    },
    dark: {
      dot: "#AF84E6",
      dotBorder: "#CCB0F2",
      pillFill: "rgba(175, 132, 230, 0.25)",
      subtleFill: "rgba(175, 132, 230, 0.16)",
      highlighter: "rgba(175, 132, 230, 0.34)",
      stroke: "#BC94EE",
      classicBar: "rgba(198, 158, 242, 0.38)",
    },
  },
  {
    id: "particle",
    label: "Particle",
    light: {
      dot: "#38A2A4",
      dotBorder: "#247A7C",
      pillFill: "#CCEBEB",
      subtleFill: "rgba(56, 162, 164, 0.15)",
      highlighter: "rgba(96, 191, 193, 0.35)",
      stroke: "#309294",
      classicBar: "#A8DDE8",
    },
    dark: {
      dot: "#54C1C4",
      dotBorder: "#8CDADF",
      pillFill: "rgba(84, 193, 196, 0.24)",
      subtleFill: "rgba(84, 193, 196, 0.16)",
      highlighter: "rgba(84, 193, 196, 0.34)",
      stroke: "#63CBCE",
      classicBar: "rgba(130, 206, 224, 0.38)",
    },
  },
  {
    id: "auxiliary",
    label: "Auxiliary",
    light: {
      dot: "#7D8085",
      dotBorder: "#5B5E63",
      pillFill: "#E2E3DF",
      subtleFill: "rgba(125, 128, 133, 0.15)",
      highlighter: "rgba(158, 161, 166, 0.33)",
      stroke: "#6F7278",
      classicBar: "#CECEC9",
    },
    dark: {
      dot: "#9FA3AA",
      dotBorder: "#C2C5CB",
      pillFill: "rgba(159, 163, 170, 0.24)",
      subtleFill: "rgba(159, 163, 170, 0.16)",
      highlighter: "rgba(159, 163, 170, 0.32)",
      stroke: "#ACB0B7",
      classicBar: "rgba(176, 179, 184, 0.34)",
    },
  },
];

export const PART_OF_SPEECH_MAP: Record<PartOfSpeech, PartOfSpeechMeta> = {
  noun: PARTS_OF_SPEECH[0],
  verb: PARTS_OF_SPEECH[1],
  adjective: PARTS_OF_SPEECH[2],
  adverb: PARTS_OF_SPEECH[3],
  particle: PARTS_OF_SPEECH[4],
  auxiliary: PARTS_OF_SPEECH[5],
};

export function getPartOfSpeechTone(
  pos: PartOfSpeech,
  scheme: HighlightColorScheme,
): PartOfSpeechTone {
  const meta = PART_OF_SPEECH_MAP[pos];
  return scheme === "dark" ? meta.dark : meta.light;
}

export type HighlightStyleMeta = {
  id: HighlightStyleKind;
  label: string;
};

export const HIGHLIGHT_STYLES: readonly HighlightStyleMeta[] = [
  { id: "classicBar", label: "Classic Bar" },
  { id: "softPill", label: "Soft Pill" },
  { id: "highlighter", label: "Highlighter" },
  { id: "capsule", label: "Capsule" },
  { id: "leafBadge", label: "Leaf Badge" },
  { id: "wavyLine", label: "Wavy Line" },
  { id: "dashedLine", label: "Dashed Line" },
  { id: "hairline", label: "Hairline" },
  { id: "dot", label: "Dot" },
  { id: "none", label: "None" },
];

export const HIGHLIGHT_STYLE_LABELS: Record<HighlightStyleKind, string> = {
  classicBar: "Classic Bar",
  softPill: "Soft Pill",
  highlighter: "Highlighter",
  capsule: "Capsule",
  leafBadge: "Leaf Badge",
  wavyLine: "Wavy Line",
  dashedLine: "Dashed Line",
  hairline: "Hairline",
  dot: "Dot",
  none: "None",
};

export type HighlightPresetMeta = {
  id: HighlightPresetId;
  label: string;
  styles: PartOfSpeechStyles;
};

export const HIGHLIGHT_PRESETS: readonly HighlightPresetMeta[] = [
  {
    id: "shapeCoded",
    label: "Shape-Coded",
    styles: {
      noun: "softPill",
      verb: "capsule",
      adjective: "wavyLine",
      adverb: "leafBadge",
      particle: "dot",
      auxiliary: "dashedLine",
    },
  },
  {
    id: "softPill",
    label: "Soft Pill",
    styles: {
      noun: "softPill",
      verb: "softPill",
      adjective: "softPill",
      adverb: "softPill",
      particle: "dot",
      auxiliary: "hairline",
    },
  },
  {
    id: "softHighlighter",
    label: "Soft Highlighter",
    styles: {
      noun: "highlighter",
      verb: "highlighter",
      adjective: "highlighter",
      adverb: "highlighter",
      particle: "highlighter",
      auxiliary: "highlighter",
    },
  },
  {
    id: "classic",
    label: "Classic",
    styles: {
      noun: "classicBar",
      verb: "classicBar",
      adjective: "classicBar",
      adverb: "classicBar",
      particle: "classicBar",
      auxiliary: "classicBar",
    },
  },
  {
    id: "plain",
    label: "Plain",
    styles: {
      noun: "none",
      verb: "none",
      adjective: "none",
      adverb: "none",
      particle: "none",
      auxiliary: "none",
    },
  },
];

export const DEFAULT_HIGHLIGHT_CONFIG: HighlightConfig = {
  styles: { ...HIGHLIGHT_PRESETS[0].styles },
  dimUnfocused: true,
};

export function matchHighlightPreset(styles: PartOfSpeechStyles): HighlightPresetId | null {
  for (const preset of HIGHLIGHT_PRESETS) {
    const matched = PARTS_OF_SPEECH.every(({ id }) => preset.styles[id] === styles[id]);
    if (matched) {
      return preset.id;
    }
  }
  return null;
}

export const DEFAULT_PREVIEW_SENTENCES: readonly PreviewSentence[] = [
  {
    id: "ja-cafe",
    language: "ja",
    tokens: [
      { id: "ja-1", text: "駅前", ruby: "えきまえ", pos: "noun" },
      { id: "ja-2", text: "の", pos: "particle" },
      { id: "ja-3", text: "古い", ruby: "ふるい", pos: "adjective" },
      { id: "ja-4", text: "喫茶店", ruby: "きっさてん", pos: "noun" },
      { id: "ja-5", text: "で", pos: "particle" },
      { id: "ja-6", text: "ゆっくり", pos: "adverb" },
      { id: "ja-7", text: "飲み", ruby: "のみ", pos: "verb" },
      { id: "ja-8", text: "ます", pos: "auxiliary" },
      { id: "ja-9", text: "。" },
    ],
  },
  {
    id: "en-audio",
    language: "en",
    tokens: [
      { id: "en-1", text: "We", ruby: "wiː", pos: "noun", spaceAfter: true },
      { id: "en-2", text: "had", ruby: "hæd", pos: "auxiliary", spaceAfter: true },
      { id: "en-3", text: "quietly", ruby: "ˈkwaɪətli", pos: "adverb", spaceAfter: true },
      { id: "en-4", text: "rebuilt", ruby: "ˌriːˈbɪlt", pos: "verb", spaceAfter: true },
      { id: "en-5", text: "the", ruby: "ðə", pos: "particle", spaceAfter: true },
      { id: "en-6", text: "fragile", ruby: "ˈfrædʒəl", pos: "adjective", spaceAfter: true },
      { id: "en-7", text: "audio", ruby: "ˈɔːdioʊ", pos: "noun" },
      { id: "en-8", text: "." },
    ],
  },
];

export type HighlightThemePalette = {
  screenBg: string;
  previewBg: string;
  cardBg: string;
  sheetBg: string;
  sheetRowActive: string;
  chipBg: string;
  chipActiveBg: string;
  chipActiveText: string;
  selectorBg: string;
  selectorPressedBg: string;
  border: string;
  divider: string;
  text: string;
  textMuted: string;
  rubyText: string;
  glyphBar: string;
  switchTrackOn: string;
  switchTrackOff: string;
  switchThumb: string;
  checkColor: string;
  handleColor: string;
  backdrop: string;
  activeRing: string;
};

const LIGHT_PALETTE: HighlightThemePalette = {
  screenBg: "#F7F7F0",
  previewBg: "#F4F5EC",
  cardBg: "#FCFDF8",
  sheetBg: "#F8F8F1",
  sheetRowActive: "#ECECE3",
  chipBg: "#F7F7F0",
  chipActiveBg: "#A4E07A",
  chipActiveText: "#1E2E14",
  selectorBg: "#ECECE4",
  selectorPressedBg: "#E2E2D8",
  border: "#E1E2D7",
  divider: "#E8E9DF",
  text: "#1F211E",
  textMuted: "#6B6D66",
  rubyText: "#7C7E76",
  glyphBar: "#8D8F87",
  switchTrackOn: "#3A5A26",
  switchTrackOff: "#D4D5CC",
  switchThumb: "#FFFFFF",
  checkColor: "#3D5F28",
  handleColor: "#B7B8AE",
  backdrop: "rgba(20, 22, 18, 0.42)",
  activeRing: "rgba(58, 90, 38, 0.28)",
};

const DARK_PALETTE: HighlightThemePalette = {
  screenBg: "#151713",
  previewBg: "#1B1E18",
  cardBg: "#1E211B",
  sheetBg: "#20231D",
  sheetRowActive: "#2C3027",
  chipBg: "#1E211B",
  chipActiveBg: "#8BD160",
  chipActiveText: "#14200D",
  selectorBg: "#2A2E25",
  selectorPressedBg: "#353A30",
  border: "#2E3329",
  divider: "#292E25",
  text: "#ECEEE8",
  textMuted: "#9A9D93",
  rubyText: "#8C9085",
  glyphBar: "#9A9D93",
  switchTrackOn: "#6EA948",
  switchTrackOff: "#3A3F35",
  switchThumb: "#F7F8F4",
  checkColor: "#8ED464",
  handleColor: "#53584D",
  backdrop: "rgba(0, 0, 0, 0.62)",
  activeRing: "rgba(139, 209, 96, 0.34)",
};

export function getHighlightPalette(scheme: HighlightColorScheme): HighlightThemePalette {
  return scheme === "dark" ? DARK_PALETTE : LIGHT_PALETTE;
}
