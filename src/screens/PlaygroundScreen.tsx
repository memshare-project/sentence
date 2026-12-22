import { Button } from "@memshare/sentence";
import type { StackScreenProps } from "@react-navigation/stack";
import { useRef, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { PlaygroundSheet } from "@/components/PlaygroundSheet";
import type { PlaygroundSheetHandle } from "@/components/PlaygroundSheetBody";
import { useTabBarInset } from "@/navigation/FloatingTabBar";
import type { PlaygroundStackParamList } from "@/navigation/types";
import { colors } from "@/theme";

type Props = StackScreenProps<PlaygroundStackParamList, "Plaza">;

export function PlaygroundScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const tabInset = useTabBarInset();
  const sheetRef = useRef<PlaygroundSheetHandle>(null);
  const [pressCount, setPressCount] = useState(0);

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 12 }]}>
      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: tabInset }]}
        showsVerticalScrollIndicator={false}
      >
        <Text accessibilityRole="header" style={styles.title}>
          演示广场
        </Text>
        <Text style={styles.subtitle}>这里集中试底部弹层、页面栈和悬浮标签栏。</Text>

        <Button
          title={`点了 ${pressCount} 次`}
          onPress={() => setPressCount((count) => count + 1)}
        />

        <Pressable
          accessibilityRole="button"
          onPress={() => sheetRef.current?.present()}
          style={styles.card}
        >
          <Text style={styles.cardTitle}>底部弹层</Text>
          <Text style={styles.cardBody}>打开一个可拖拽的弹层，试试吸附、抬高和关闭。</Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate("StackDemo")}
          style={styles.card}
        >
          <Text style={styles.cardTitle}>页面栈</Text>
          <Text style={styles.cardBody}>推进一个新页面。返回后仍停在广场，标签栏保持悬浮。</Text>
        </Pressable>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>悬浮标签栏</Text>
          <Text style={styles.cardBody}>
            底部那条深色胶囊是自定义标签栏，盖在内容上面，不挤占列表高度。
          </Text>
        </View>
      </ScrollView>

      <PlaygroundSheet sheetRef={sheetRef} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: 20,
    gap: 12,
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: colors.text,
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.muted,
    marginBottom: 8,
  },
  card: {
    padding: 18,
    borderRadius: 20,
    backgroundColor: colors.card,
    gap: 6,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text,
  },
  cardBody: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.muted,
  },
});
