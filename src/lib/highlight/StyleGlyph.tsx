import { StyleSheet, View } from "react-native";

import { getHighlightPalette, getPartOfSpeechTone } from "./presets";
import type { HighlightColorScheme, HighlightStyleKind, PartOfSpeech } from "./types";
import { DashedUnderline, WavyUnderline } from "./WavyUnderline";

export type StyleGlyphProps = {
  styleKind: HighlightStyleKind;
  pos: PartOfSpeech;
  colorScheme?: HighlightColorScheme;
  size?: "sm" | "md";
};

/**
 * 缩略图图标：用于在词性行右侧下拉胶囊与底部弹层列表中直观预览 10 种高亮样式。
 */
export function StyleGlyph({
  styleKind,
  pos,
  colorScheme = "light",
  size = "sm",
}: StyleGlyphProps) {
  const tone = getPartOfSpeechTone(pos, colorScheme);
  const palette = getHighlightPalette(colorScheme);
  const boxW = size === "md" ? 26 : 22;
  const boxH = size === "md" ? 18 : 15;
  const barW = size === "md" ? 11 : 9;

  if (styleKind === "classicBar") {
    return (
      <View style={[styles.center, { width: boxW, height: boxH }]}>
        <View
          style={{
            width: boxW - 4,
            height: size === "md" ? 6.5 : 5.5,
            borderRadius: 3,
            backgroundColor: tone.classicBar,
          }}
        />
      </View>
    );
  }

  if (styleKind === "softPill") {
    return (
      <View style={[styles.center, { width: boxW, height: boxH }]}>
        <View
          style={[
            styles.center,
            {
              width: boxW - 2,
              height: size === "md" ? 14 : 12,
              borderRadius: 4,
              backgroundColor: tone.pillFill,
            },
          ]}
        >
          <View style={[styles.textBar, { width: barW, backgroundColor: palette.glyphBar }]} />
        </View>
      </View>
    );
  }

  if (styleKind === "highlighter") {
    return (
      <View style={[styles.center, { width: boxW, height: boxH }]}>
        <View
          style={{
            width: boxW - 3,
            height: size === "md" ? 7 : 6,
            borderRadius: 3,
            backgroundColor: tone.highlighter,
            position: "absolute",
            bottom: size === "md" ? 3 : 2,
          }}
        />
        <View
          style={[
            styles.textBar,
            { width: barW, backgroundColor: palette.glyphBar, marginBottom: 1 },
          ]}
        />
      </View>
    );
  }

  if (styleKind === "capsule") {
    return (
      <View style={[styles.center, { width: boxW, height: boxH }]}>
        <View
          style={[
            styles.center,
            {
              width: boxW - 2,
              height: size === "md" ? 14 : 12,
              borderRadius: 999,
              borderWidth: 1.25,
              borderColor: tone.stroke,
              backgroundColor: tone.subtleFill,
            },
          ]}
        >
          <View style={[styles.textBar, { width: barW, backgroundColor: palette.glyphBar }]} />
        </View>
      </View>
    );
  }

  if (styleKind === "leafBadge") {
    return (
      <View style={[styles.center, { width: boxW, height: boxH }]}>
        <View
          style={[
            styles.center,
            {
              width: boxW - 2,
              height: size === "md" ? 14 : 12,
              borderTopLeftRadius: 6,
              borderBottomRightRadius: 6,
              borderTopRightRadius: 2,
              borderBottomLeftRadius: 2,
              borderWidth: 1.25,
              borderColor: tone.stroke,
              backgroundColor: tone.subtleFill,
            },
          ]}
        >
          <View style={[styles.textBar, { width: barW, backgroundColor: palette.glyphBar }]} />
          <View
            style={{
              position: "absolute",
              top: -1.5,
              right: -1.5,
              width: 3.5,
              height: 3.5,
              borderRadius: 2,
              backgroundColor: tone.stroke,
            }}
          />
        </View>
      </View>
    );
  }

  if (styleKind === "wavyLine") {
    return (
      <View style={[styles.stack, { width: boxW, height: boxH }]}>
        <View style={[styles.textBar, { width: barW, backgroundColor: palette.glyphBar }]} />
        <WavyUnderline
          width={boxW - 4}
          color={tone.stroke}
          strokeWidth={1.2}
          waveWidth={4.5}
          height={3.6}
        />
      </View>
    );
  }

  if (styleKind === "dashedLine") {
    return (
      <View style={[styles.stack, { width: boxW, height: boxH }]}>
        <View style={[styles.textBar, { width: barW, backgroundColor: palette.glyphBar }]} />
        <DashedUnderline
          width={boxW - 4}
          color={tone.stroke}
          dashWidth={3.5}
          gap={2}
          thickness={1.4}
        />
      </View>
    );
  }

  if (styleKind === "hairline") {
    return (
      <View style={[styles.stack, { width: boxW, height: boxH }]}>
        <View style={[styles.textBar, { width: barW, backgroundColor: palette.glyphBar }]} />
        <View
          style={{
            width: boxW - 5,
            height: 1.4,
            borderRadius: 1,
            backgroundColor: tone.stroke,
          }}
        />
      </View>
    );
  }

  if (styleKind === "dot") {
    return (
      <View style={[styles.stack, { width: boxW, height: boxH }]}>
        <View style={[styles.textBar, { width: barW, backgroundColor: palette.glyphBar }]} />
        <View
          style={{
            width: 3.5,
            height: 3.5,
            borderRadius: 2,
            backgroundColor: tone.stroke,
          }}
        />
      </View>
    );
  }

  return (
    <View style={[styles.center, { width: boxW, height: boxH }]}>
      <View style={[styles.textBar, { width: barW, backgroundColor: palette.glyphBar }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    alignItems: "center",
    justifyContent: "center",
  },
  stack: {
    alignItems: "center",
    justifyContent: "center",
    gap: 3.5,
  },
  textBar: {
    height: 1.5,
    borderRadius: 1,
  },
});
