import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors } from "@/theme";

export type PlaygroundSheetHandle = {
  present: () => void;
  dismiss: () => void;
  snapToIndex: (index: number) => void;
};

type Props = {
  onExpand: () => void;
  onHalf: () => void;
  onClose: () => void;
};

export function PlaygroundSheetBody({ onExpand, onHalf, onClose }: Props) {
  return (
    <View style={styles.sheet}>
      <Text style={styles.sheetTitle}>底部弹层</Text>
      <Text style={styles.sheetBody}>
        上拉可以到更高一档，下拉或点遮罩会关掉。弹层盖住悬浮标签栏，关掉之后广场还在。
      </Text>
      <View style={styles.actions}>
        <Pressable accessibilityRole="button" onPress={onExpand} style={styles.action}>
          <Text style={styles.actionLabel}>抬高</Text>
        </Pressable>
        <Pressable accessibilityRole="button" onPress={onHalf} style={styles.action}>
          <Text style={styles.actionLabel}>半屏</Text>
        </Pressable>
        <Pressable accessibilityRole="button" onPress={onClose} style={styles.action}>
          <Text style={styles.actionLabel}>关闭</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sheet: {
    paddingHorizontal: 20,
    paddingBottom: 28,
    gap: 12,
  },
  sheetTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: colors.text,
  },
  sheetBody: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.muted,
  },
  actions: {
    flexDirection: "row",
    gap: 8,
  },
  action: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: colors.background,
  },
  actionLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.text,
  },
});
