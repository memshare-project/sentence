import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { CheckIcon } from "./Icons";
import { getHighlightPalette, HIGHLIGHT_STYLES, PART_OF_SPEECH_MAP } from "./presets";
import { StyleGlyph } from "./StyleGlyph";
import type { HighlightColorScheme, HighlightStyleKind, PartOfSpeech } from "./types";

export type StylePickerSheetProps = {
  pos: PartOfSpeech | null;
  selectedStyle: HighlightStyleKind | null;
  colorScheme?: HighlightColorScheme;
  bottomInset?: number;
  onSelect: (pos: PartOfSpeech, styleKind: HighlightStyleKind) => void;
  onClose: () => void;
};

/**
 * 词性样式选择底部弹层：列出 10 种高亮样式并附带当前词性配色缩略图。
 */
export function StylePickerSheet({
  pos,
  selectedStyle,
  colorScheme = "light",
  bottomInset = 0,
  onSelect,
  onClose,
}: StylePickerSheetProps) {
  const palette = getHighlightPalette(colorScheme);
  const visible = pos != null;
  const posMeta = pos ? PART_OF_SPEECH_MAP[pos] : null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close highlight style picker"
          onPress={onClose}
          style={[styles.backdrop, { backgroundColor: palette.backdrop }]}
        />

        {pos && posMeta ? (
          <View
            accessibilityViewIsModal
            style={[
              styles.sheet,
              {
                backgroundColor: palette.sheetBg,
                paddingBottom: Math.max(bottomInset, 16),
              },
            ]}
          >
            <View style={styles.handleWrap}>
              <View style={[styles.handle, { backgroundColor: palette.handleColor }]} />
            </View>

            <View style={styles.header}>
              <Text style={[styles.title, { color: palette.text }]}>{posMeta.label}</Text>
            </View>

            <ScrollView
              style={styles.list}
              contentContainerStyle={styles.listContent}
              showsVerticalScrollIndicator={false}
            >
              {HIGHLIGHT_STYLES.map((item) => {
                const selected = item.id === selectedStyle;
                return (
                  <Pressable
                    key={item.id}
                    accessibilityRole="button"
                    accessibilityState={{ selected }}
                    accessibilityLabel={`${posMeta.label}: ${item.label}`}
                    onPress={() => onSelect(pos, item.id)}
                    style={({ pressed }) => [
                      styles.optionRow,
                      selected && { backgroundColor: palette.sheetRowActive },
                      pressed &&
                        !selected && { backgroundColor: palette.sheetRowActive, opacity: 0.7 },
                    ]}
                  >
                    <View style={styles.optionLeft}>
                      <StyleGlyph
                        styleKind={item.id}
                        pos={pos}
                        colorScheme={colorScheme}
                        size="md"
                      />
                      <Text
                        style={[
                          styles.optionLabel,
                          { color: palette.text },
                          selected && styles.optionLabelSelected,
                        ]}
                      >
                        {item.label}
                      </Text>
                    </View>
                    {selected ? <CheckIcon color={palette.checkColor} size={15} /> : null}
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>
        ) : null}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
  },
  backdrop: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
  sheet: {
    width: "100%",
    maxWidth: 480,
    maxHeight: "76%",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: "hidden",
    shadowColor: "#000000",
    shadowOpacity: 0.16,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: -6 },
    elevation: 16,
  },
  handleWrap: {
    alignItems: "center",
    paddingTop: 12,
    paddingBottom: 10,
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
  },
  header: {
    paddingHorizontal: 22,
    paddingTop: 4,
    paddingBottom: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
  },
  list: {
    flexGrow: 0,
  },
  listContent: {
    paddingHorizontal: 10,
    paddingBottom: 8,
    gap: 2,
  },
  optionRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    paddingVertical: 13,
    borderRadius: 12,
  },
  optionLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  optionLabel: {
    fontSize: 15,
    fontWeight: "400",
  },
  optionLabelSelected: {
    fontWeight: "600",
  },
});
