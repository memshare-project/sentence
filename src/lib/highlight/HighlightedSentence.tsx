import { useCallback, useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, View, type LayoutChangeEvent } from "react-native";

import { getHighlightPalette, getPartOfSpeechTone } from "./presets";
import type {
  HighlightColorScheme,
  HighlightStyleKind,
  PartOfSpeechStyles,
  SentenceToken,
} from "./types";
import { DashedUnderline, WavyUnderline } from "./WavyUnderline";

export type HighlightedSentenceProps = {
  tokens: readonly SentenceToken[];
  stylesByPos: PartOfSpeechStyles;
  dimUnfocused?: boolean;
  activeTokenId?: string | null;
  onTokenPress?: (token: SentenceToken) => void;
  colorScheme?: HighlightColorScheme;
};

function isBoxStyle(styleKind: HighlightStyleKind): boolean {
  return (
    styleKind === "softPill" ||
    styleKind === "capsule" ||
    styleKind === "leafBadge" ||
    styleKind === "highlighter" ||
    styleKind === "classicBar"
  );
}

export function HighlightedSentence({
  tokens,
  stylesByPos,
  dimUnfocused = true,
  activeTokenId = null,
  onTokenPress,
  colorScheme = "light",
}: HighlightedSentenceProps) {
  const hasRuby = useMemo(() => tokens.some((token) => Boolean(token.ruby)), [tokens]);
  const hasFocus = activeTokenId != null;

  return (
    <View style={styles.sentenceRow}>
      {tokens.map((token, index) => {
        const nextToken = tokens[index + 1];
        const nextIsPunctuation = nextToken != null && nextToken.pos == null;
        const styleKind: HighlightStyleKind = token.pos ? stylesByPos[token.pos] : "none";
        const nextStyleKind: HighlightStyleKind = nextToken?.pos
          ? stylesByPos[nextToken.pos]
          : "none";

        let marginRight = 0;
        if (!nextIsPunctuation && nextToken != null) {
          if (token.spaceAfter) {
            marginRight = isBoxStyle(styleKind) || isBoxStyle(nextStyleKind) ? 5 : 4;
          } else if (styleKind !== "none" || nextStyleKind !== "none") {
            marginRight = 4;
          } else if (token.ruby || nextToken.ruby) {
            marginRight = 2;
          }
        }

        const isActive = activeTokenId === token.id;
        const dimmed = hasFocus && dimUnfocused && !isActive;

        return (
          <TokenItem
            key={token.id}
            token={token}
            styleKind={styleKind}
            hasRuby={hasRuby}
            marginRight={marginRight}
            isActive={isActive}
            dimmed={dimmed}
            colorScheme={colorScheme}
            onPress={onTokenPress}
          />
        );
      })}
    </View>
  );
}

function TokenItem({
  token,
  styleKind,
  hasRuby,
  marginRight,
  isActive,
  dimmed,
  colorScheme,
  onPress,
}: {
  token: SentenceToken;
  styleKind: HighlightStyleKind;
  hasRuby: boolean;
  marginRight: number;
  isActive: boolean;
  dimmed: boolean;
  colorScheme: HighlightColorScheme;
  onPress?: (token: SentenceToken) => void;
}) {
  const palette = getHighlightPalette(colorScheme);
  const tone = token.pos ? getPartOfSpeechTone(token.pos, colorScheme) : null;
  const [wordWidth, setWordWidth] = useState(0);

  const onWordLayout = useCallback((event: LayoutChangeEvent) => {
    const nextWidth = Math.round(event.nativeEvent.layout.width);
    setWordWidth((prev) => (prev === nextWidth ? prev : nextWidth));
  }, []);

  const horizontalPadding =
    styleKind === "capsule" || styleKind === "leafBadge"
      ? 7
      : styleKind === "softPill"
        ? 5
        : styleKind === "classicBar" || styleKind === "highlighter"
          ? 3
          : styleKind === "wavyLine" || styleKind === "dashedLine" || styleKind === "hairline"
            ? 1.5
            : 0;

  const underlineWidth = Math.max(12, wordWidth - horizontalPadding);
  const interactive = Boolean(onPress && token.pos != null);

  const content = (
    <View style={[styles.tokenColumn, { marginRight, opacity: dimmed ? 0.3 : 1 }]}>
      {hasRuby ? (
        <View style={styles.rubySlot}>
          {token.ruby ? (
            <Text style={[styles.rubyText, { color: palette.rubyText }]} numberOfLines={1}>
              {token.ruby}
            </Text>
          ) : null}
        </View>
      ) : null}

      <View
        onLayout={onWordLayout}
        style={[
          styles.wordBox,
          { paddingHorizontal: horizontalPadding },
          isActive && {
            borderRadius: 8,
            outlineStyle: "solid",
            outlineWidth: 2,
            outlineColor: palette.activeRing,
          },
        ]}
      >
        {tone && styleKind === "softPill" ? (
          <View
            pointerEvents="none"
            style={[styles.softPillBg, { backgroundColor: tone.pillFill }]}
          />
        ) : null}

        {tone && styleKind === "classicBar" ? (
          <View
            pointerEvents="none"
            style={[styles.classicBarBg, { backgroundColor: tone.classicBar }]}
          />
        ) : null}

        {tone && styleKind === "highlighter" ? (
          <View
            pointerEvents="none"
            style={[styles.highlighterBg, { backgroundColor: tone.highlighter }]}
          />
        ) : null}

        {tone && styleKind === "capsule" ? (
          <View
            pointerEvents="none"
            style={[
              styles.capsuleBg,
              { borderColor: tone.stroke, backgroundColor: tone.subtleFill },
            ]}
          />
        ) : null}

        {tone && styleKind === "leafBadge" ? (
          <View
            pointerEvents="none"
            style={[
              styles.leafBadgeBg,
              { borderColor: tone.stroke, backgroundColor: tone.subtleFill },
            ]}
          >
            <View style={[styles.leafCornerDot, { backgroundColor: tone.stroke }]} />
          </View>
        ) : null}

        <Text style={[styles.wordText, { color: palette.text }, isActive && styles.wordTextActive]}>
          {token.text}
        </Text>
      </View>

      <View style={styles.underlineSlot}>
        {tone && styleKind === "wavyLine" && wordWidth > 0 ? (
          <WavyUnderline
            width={underlineWidth}
            color={tone.stroke}
            strokeWidth={1.35}
            waveWidth={5}
            height={4}
          />
        ) : null}

        {tone && styleKind === "dashedLine" && wordWidth > 0 ? (
          <DashedUnderline
            width={underlineWidth}
            color={tone.stroke}
            dashWidth={3.5}
            gap={2}
            thickness={1.5}
          />
        ) : null}

        {tone && styleKind === "hairline" && wordWidth > 0 ? (
          <View
            style={[styles.hairline, { width: underlineWidth, backgroundColor: tone.stroke }]}
          />
        ) : null}

        {tone && styleKind === "dot" ? (
          <View style={[styles.dot, { backgroundColor: tone.stroke }]} />
        ) : null}
      </View>
    </View>
  );

  if (!interactive) {
    return content;
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${token.text}${token.pos ? ` (${token.pos})` : ""}`}
      accessibilityState={{ selected: isActive }}
      onPress={() => onPress?.(token)}
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  sentenceRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "flex-end",
    rowGap: 6,
  },
  tokenColumn: {
    alignItems: "center",
  },
  rubySlot: {
    minHeight: 14,
    justifyContent: "flex-end",
    alignItems: "center",
    marginBottom: 1,
  },
  rubyText: {
    fontSize: 10,
    lineHeight: 13,
    letterSpacing: 0.1,
  },
  wordBox: {
    height: 26,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  wordText: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: "500",
  },
  wordTextActive: {
    fontWeight: "700",
  },
  softPillBg: {
    position: "absolute",
    top: 1,
    bottom: 1,
    left: 0,
    right: 0,
    borderRadius: 6,
  },
  classicBarBg: {
    position: "absolute",
    left: 0.5,
    right: 0.5,
    bottom: 2,
    height: 10,
    borderRadius: 2.5,
  },
  highlighterBg: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 2,
    height: 10,
    borderRadius: 4,
  },
  capsuleBg: {
    position: "absolute",
    top: 1,
    bottom: 1,
    left: 0,
    right: 0,
    borderRadius: 999,
    borderWidth: 1.25,
  },
  leafBadgeBg: {
    position: "absolute",
    top: 1,
    bottom: 1,
    left: 0,
    right: 0,
    borderTopLeftRadius: 10,
    borderBottomRightRadius: 10,
    borderTopRightRadius: 3,
    borderBottomLeftRadius: 3,
    borderWidth: 1.25,
  },
  leafCornerDot: {
    position: "absolute",
    top: -2,
    right: -2,
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  underlineSlot: {
    height: 6,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 1,
  },
  hairline: {
    height: 1.5,
    borderRadius: 1,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
  },
});
