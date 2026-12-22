import { useCallback, useEffect, useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { HighlightedSentence } from "./HighlightedSentence";
import { CheckIcon, ChevronIcon, MoonIcon, PlayPauseIcon, SlidersIcon, SunIcon } from "./Icons";
import {
  DEFAULT_HIGHLIGHT_CONFIG,
  DEFAULT_PREVIEW_SENTENCES,
  getHighlightPalette,
  getPartOfSpeechTone,
  HIGHLIGHT_PRESETS,
  HIGHLIGHT_STYLE_LABELS,
  matchHighlightPreset,
  PARTS_OF_SPEECH,
} from "./presets";
import { StyleGlyph } from "./StyleGlyph";
import { StylePickerSheet } from "./StylePickerSheet";
import type {
  HighlightColorScheme,
  HighlightConfig,
  HighlightStyleKind,
  PartOfSpeech,
  PreviewSentence,
  SentenceToken,
} from "./types";

export type HighlightStyleSettingsProps = {
  /** 受控配置；不传则组件内部维护状态 */
  value?: HighlightConfig;
  defaultValue?: HighlightConfig;
  onChange?: (next: HighlightConfig) => void;
  /** 预览句列表，默认提供日英双语例句 */
  sentences?: readonly PreviewSentence[];
  /** 受控亮/暗色预览主题 */
  colorScheme?: HighlightColorScheme;
  defaultColorScheme?: HighlightColorScheme;
  onColorSchemeChange?: (scheme: HighlightColorScheme) => void;
  /** 顶部标题，默认 Highlight Style */
  title?: string;
  /** 传入后在左上角显示返回按钮 */
  onBack?: () => void;
  contentTopInset?: number;
  contentBottomInset?: number;
  sheetBottomInset?: number;
};

/**
 * 句子语法高亮风格配置页面组件：支持预设切换、暗色预览、聚焦弱化演示以及按词性精细自定义。
 */
export function HighlightStyleSettings({
  value,
  defaultValue = DEFAULT_HIGHLIGHT_CONFIG,
  onChange,
  sentences = DEFAULT_PREVIEW_SENTENCES,
  colorScheme: controlledScheme,
  defaultColorScheme = "light",
  onColorSchemeChange,
  title = "Highlight Style",
  onBack,
  contentTopInset = 0,
  contentBottomInset = 24,
  sheetBottomInset = 0,
}: HighlightStyleSettingsProps) {
  const [internalConfig, setInternalConfig] = useState<HighlightConfig>(() => ({
    styles: { ...defaultValue.styles },
    dimUnfocused: defaultValue.dimUnfocused,
  }));
  const [internalScheme, setInternalScheme] = useState<HighlightColorScheme>(defaultColorScheme);
  const [customizeExpanded, setCustomizeExpanded] = useState(true);
  const [editingPos, setEditingPos] = useState<PartOfSpeech | null>(null);
  const [activeTokenId, setActiveTokenId] = useState<string | null>(null);
  const [isAutoStepping, setIsAutoStepping] = useState(false);

  const config = value ?? internalConfig;
  const colorScheme = controlledScheme ?? internalScheme;
  const palette = getHighlightPalette(colorScheme);

  const updateConfig = useCallback(
    (updater: (prev: HighlightConfig) => HighlightConfig) => {
      const next = updater(config);
      if (value == null) {
        setInternalConfig(next);
      }
      onChange?.(next);
    },
    [config, onChange, value],
  );

  const toggleColorScheme = useCallback(() => {
    const next: HighlightColorScheme = colorScheme === "light" ? "dark" : "light";
    if (controlledScheme == null) {
      setInternalScheme(next);
    }
    onColorSchemeChange?.(next);
  }, [colorScheme, controlledScheme, onColorSchemeChange]);

  const activePresetId = useMemo(() => matchHighlightPreset(config.styles), [config.styles]);

  const focusableTokenIds = useMemo(
    () =>
      sentences.flatMap((sentence) =>
        sentence.tokens.filter((token) => token.pos != null).map((token) => token.id),
      ),
    [sentences],
  );

  useEffect(() => {
    if (!isAutoStepping || focusableTokenIds.length === 0) {
      return;
    }
    const timer = setInterval(() => {
      setActiveTokenId((current) => {
        if (current == null) {
          return focusableTokenIds[0] ?? null;
        }
        const idx = focusableTokenIds.indexOf(current);
        if (idx < 0 || idx >= focusableTokenIds.length - 1) {
          return focusableTokenIds[0] ?? null;
        }
        return focusableTokenIds[idx + 1] ?? null;
      });
    }, 950);

    return () => clearInterval(timer);
  }, [focusableTokenIds, isAutoStepping]);

  const handleTogglePlay = useCallback(() => {
    setIsAutoStepping((prev) => {
      if (prev) {
        setActiveTokenId(null);
        return false;
      }
      setActiveTokenId((current) => current ?? focusableTokenIds[0] ?? null);
      return true;
    });
  }, [focusableTokenIds]);

  const handleTokenPress = useCallback((token: SentenceToken) => {
    setIsAutoStepping(false);
    setActiveTokenId((current) => (current === token.id ? null : token.id));
  }, []);

  const handlePresetSelect = useCallback(
    (presetStyles: HighlightConfig["styles"]) => {
      updateConfig((prev) => ({
        ...prev,
        styles: { ...presetStyles },
      }));
    },
    [updateConfig],
  );

  const handleToggleDim = useCallback(() => {
    updateConfig((prev) => ({
      ...prev,
      dimUnfocused: !prev.dimUnfocused,
    }));
  }, [updateConfig]);

  const handleSelectPosStyle = useCallback(
    (pos: PartOfSpeech, styleKind: HighlightStyleKind) => {
      updateConfig((prev) => ({
        ...prev,
        styles: {
          ...prev.styles,
          [pos]: styleKind,
        },
      }));
      setEditingPos(null);
    },
    [updateConfig],
  );

  return (
    <View style={[styles.screen, { backgroundColor: palette.screenBg }]}>
      <View style={[styles.topBar, { paddingTop: contentTopInset + 10 }]}>
        <View style={styles.topBarSide}>
          {onBack ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Back"
              onPress={onBack}
              style={styles.iconHit}
            >
              <ChevronIcon color={palette.text} direction="left" size={16} />
            </Pressable>
          ) : null}
        </View>
        <Text accessibilityRole="header" style={[styles.headerTitle, { color: palette.text }]}>
          {title}
        </Text>
        <View style={styles.topBarSide} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.content, { paddingBottom: contentBottomInset }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.subtitleRow}>
          <Text style={[styles.subtitle, { color: palette.textMuted }]}>
            Choose how words and parts of speech are highlighted
          </Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={
              colorScheme === "light" ? "Switch to dark preview" : "Switch to light preview"
            }
            onPress={toggleColorScheme}
            style={({ pressed }) => [styles.themeButton, pressed && styles.pressed]}
          >
            {colorScheme === "light" ? (
              <MoonIcon color={palette.textMuted} cutoutColor={palette.screenBg} size={18} />
            ) : (
              <SunIcon color={palette.textMuted} size={18} />
            )}
          </Pressable>
        </View>

        <View
          style={[
            styles.previewCard,
            { backgroundColor: palette.previewBg, borderColor: palette.border },
          ]}
        >
          <View style={styles.previewBody}>
            {sentences.map((sentence, index) => (
              <View key={sentence.id}>
                {index > 0 ? (
                  <View style={[styles.previewDivider, { backgroundColor: palette.divider }]} />
                ) : null}
                <HighlightedSentence
                  tokens={sentence.tokens}
                  stylesByPos={config.styles}
                  dimUnfocused={config.dimUnfocused}
                  activeTokenId={activeTokenId}
                  onTokenPress={handleTokenPress}
                  colorScheme={colorScheme}
                />
              </View>
            ))}
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel={isAutoStepping ? "Stop focus preview" : "Preview active word focus"}
            onPress={handleTogglePlay}
            style={({ pressed }) => [
              styles.playPill,
              {
                backgroundColor: isAutoStepping ? palette.chipActiveBg : palette.selectorBg,
                borderColor: palette.border,
              },
              pressed && styles.pressed,
            ]}
          >
            <PlayPauseIcon
              playing={isAutoStepping}
              color={isAutoStepping ? palette.chipActiveText : palette.textMuted}
              size={10}
            />
          </Pressable>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.presetRow}
        >
          {HIGHLIGHT_PRESETS.map((preset) => {
            const selected = activePresetId === preset.id;
            return (
              <Pressable
                key={preset.id}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                onPress={() => handlePresetSelect(preset.styles)}
                style={({ pressed }) => [
                  styles.presetChip,
                  {
                    backgroundColor: selected ? palette.chipActiveBg : palette.chipBg,
                    borderColor: selected ? palette.chipActiveBg : palette.border,
                  },
                  pressed && styles.pressed,
                ]}
              >
                {selected ? <CheckIcon color={palette.chipActiveText} size={13} /> : null}
                <Text
                  style={[
                    styles.presetLabel,
                    { color: selected ? palette.chipActiveText : palette.text },
                    selected && styles.presetLabelActive,
                  ]}
                >
                  {preset.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <Pressable
          accessibilityRole="switch"
          accessibilityState={{ checked: config.dimUnfocused }}
          onPress={handleToggleDim}
          style={[styles.dimCard, { backgroundColor: palette.cardBg, borderColor: palette.border }]}
        >
          <View style={styles.dimCopy}>
            <Text style={[styles.dimTitle, { color: palette.text }]}>Dim Unfocused Words</Text>
            <Text style={[styles.dimSubtitle, { color: palette.textMuted }]}>
              Gently dim past and upcoming words to keep focus on the active word
            </Text>
          </View>
          <View
            style={[
              styles.switchTrack,
              {
                backgroundColor: config.dimUnfocused
                  ? palette.switchTrackOn
                  : palette.switchTrackOff,
              },
            ]}
          >
            <View
              style={[
                styles.switchThumb,
                {
                  backgroundColor: palette.switchThumb,
                  transform: [{ translateX: config.dimUnfocused ? 18 : 0 }],
                },
              ]}
            />
          </View>
        </Pressable>

        <View style={styles.sectionBlock}>
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ expanded: customizeExpanded }}
            onPress={() => setCustomizeExpanded((prev) => !prev)}
            style={styles.sectionHeader}
          >
            <View style={styles.sectionTitleRow}>
              <SlidersIcon color={palette.textMuted} size={14} />
              <Text style={[styles.sectionTitle, { color: palette.text }]}>
                Customize by Part of Speech
              </Text>
              {activePresetId == null ? (
                <View
                  style={[
                    styles.customBadge,
                    { backgroundColor: palette.selectorBg, borderColor: palette.border },
                  ]}
                >
                  <Text style={[styles.customBadgeText, { color: palette.textMuted }]}>Custom</Text>
                </View>
              ) : null}
            </View>
            <ChevronIcon
              color={palette.textMuted}
              direction={customizeExpanded ? "up" : "down"}
              size={12}
            />
          </Pressable>

          {customizeExpanded ? (
            <View
              style={[
                styles.posCard,
                { backgroundColor: palette.cardBg, borderColor: palette.border },
              ]}
            >
              {PARTS_OF_SPEECH.map((posItem, index) => {
                const styleKind = config.styles[posItem.id];
                const tone = getPartOfSpeechTone(posItem.id, colorScheme);
                const isLast = index === PARTS_OF_SPEECH.length - 1;

                return (
                  <Pressable
                    key={posItem.id}
                    accessibilityRole="button"
                    accessibilityLabel={`${posItem.label}, ${HIGHLIGHT_STYLE_LABELS[styleKind]}`}
                    onPress={() => setEditingPos(posItem.id)}
                    style={({ pressed }) => [
                      styles.posRow,
                      !isLast && {
                        borderBottomWidth: StyleSheet.hairlineWidth,
                        borderBottomColor: palette.divider,
                      },
                      pressed && { backgroundColor: palette.previewBg },
                    ]}
                  >
                    <View style={styles.posLeft}>
                      <View
                        style={[
                          styles.posDot,
                          { backgroundColor: tone.dot, borderColor: tone.dotBorder },
                        ]}
                      />
                      <Text style={[styles.posLabel, { color: palette.text }]}>
                        {posItem.label}
                      </Text>
                    </View>

                    <View style={[styles.selectorPill, { backgroundColor: palette.selectorBg }]}>
                      <StyleGlyph
                        styleKind={styleKind}
                        pos={posItem.id}
                        colorScheme={colorScheme}
                        size="sm"
                      />
                      <Text style={[styles.selectorLabel, { color: palette.text }]}>
                        {HIGHLIGHT_STYLE_LABELS[styleKind]}
                      </Text>
                      <ChevronIcon color={palette.textMuted} direction="down" size={10} />
                    </View>
                  </Pressable>
                );
              })}
            </View>
          ) : null}
        </View>
      </ScrollView>

      <StylePickerSheet
        pos={editingPos}
        selectedStyle={editingPos ? config.styles[editingPos] : null}
        colorScheme={colorScheme}
        bottomInset={sheetBottomInset}
        onSelect={handleSelectPosStyle}
        onClose={() => setEditingPos(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    overflow: "hidden",
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    paddingBottom: 12,
  },
  topBarSide: {
    width: 36,
    height: 36,
    justifyContent: "center",
    alignItems: "flex-start",
  },
  iconHit: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "600",
    letterSpacing: -0.1,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 16,
    gap: 14,
    maxWidth: 960,
    width: "100%",
    alignSelf: "center",
  },
  subtitleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    paddingHorizontal: 2,
    marginTop: 4,
  },
  subtitle: {
    fontSize: 12.5,
    lineHeight: 18,
    flex: 1,
  },
  themeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  previewCard: {
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
    position: "relative",
  },
  previewBody: {
    gap: 10,
    paddingRight: 26,
  },
  previewDivider: {
    height: StyleSheet.hairlineWidth,
    marginBottom: 10,
  },
  playPill: {
    position: "absolute",
    right: 10,
    bottom: 10,
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: "center",
    justifyContent: "center",
  },
  presetRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 2,
  },
  presetChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 10,
    borderWidth: 1,
  },
  presetLabel: {
    fontSize: 13.5,
    fontWeight: "500",
  },
  presetLabelActive: {
    fontWeight: "600",
  },
  dimCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 14,
    paddingHorizontal: 16,
    paddingVertical: 15,
    borderRadius: 14,
    borderWidth: 1,
  },
  dimCopy: {
    flex: 1,
    gap: 3,
  },
  dimTitle: {
    fontSize: 15,
    fontWeight: "600",
  },
  dimSubtitle: {
    fontSize: 12.5,
    lineHeight: 17,
  },
  switchTrack: {
    width: 46,
    height: 28,
    borderRadius: 14,
    padding: 3,
    justifyContent: "center",
  },
  switchThumb: {
    width: 22,
    height: 22,
    borderRadius: 11,
    shadowColor: "#000000",
    shadowOpacity: 0.16,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
  },
  sectionBlock: {
    gap: 10,
    marginTop: 4,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 4,
    paddingVertical: 4,
  },
  sectionTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  sectionTitle: {
    fontSize: 13.5,
    fontWeight: "600",
  },
  customBadge: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
  },
  customBadgeText: {
    fontSize: 11,
    fontWeight: "500",
  },
  posCard: {
    borderRadius: 14,
    borderWidth: 1,
    overflow: "hidden",
  },
  posRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    paddingVertical: 11,
    minHeight: 50,
  },
  posLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  posDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 1,
  },
  posLabel: {
    fontSize: 14,
    fontWeight: "500",
  },
  selectorPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 9,
  },
  selectorLabel: {
    fontSize: 12.5,
    fontWeight: "500",
  },
  pressed: {
    opacity: 0.72,
  },
});
