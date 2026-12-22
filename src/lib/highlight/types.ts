export type PartOfSpeech = "noun" | "verb" | "adjective" | "adverb" | "particle" | "auxiliary";

export type HighlightStyleKind =
  | "classicBar"
  | "softPill"
  | "highlighter"
  | "capsule"
  | "leafBadge"
  | "wavyLine"
  | "dashedLine"
  | "hairline"
  | "dot"
  | "none";

export type HighlightPresetId = "shapeCoded" | "softPill" | "softHighlighter" | "classic" | "plain";

export type HighlightColorScheme = "light" | "dark";

export type PartOfSpeechStyles = Record<PartOfSpeech, HighlightStyleKind>;

export type HighlightConfig = {
  styles: PartOfSpeechStyles;
  dimUnfocused: boolean;
};

export type SentenceToken = {
  id: string;
  text: string;
  /** 可选注音（假名 / 音标 / 拼音），显示在词上方 */
  ruby?: string;
  /** 词性；标点可省略 */
  pos?: PartOfSpeech;
  /** 该词后是否需要英文空格 */
  spaceAfter?: boolean;
};

export type PreviewSentence = {
  id: string;
  language: string;
  tokens: SentenceToken[];
};
