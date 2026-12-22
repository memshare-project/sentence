import {
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type RefObject,
} from "react";
import { createPortal } from "react-dom";
import { Pressable, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { colors } from "@/theme";

import { PlaygroundSheetBody, type PlaygroundSheetHandle } from "./PlaygroundSheetBody";

const LOW = 0.46;
const HIGH = 0.82;

type Props = {
  sheetRef: RefObject<PlaygroundSheetHandle | null>;
};

type DragNode = {
  addEventListener: (type: "pointerdown", listener: (event: PointerEvent) => void) => void;
  removeEventListener: (type: "pointerdown", listener: (event: PointerEvent) => void) => void;
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function PlaygroundSheet({ sheetRef }: Props) {
  const insets = useSafeAreaInsets();
  const [open, setOpen] = useState(false);
  const [ratio, setRatio] = useState(LOW);
  const ratioRef = useRef(LOW);
  const handleRef = useRef<DragNode | null>(null);

  const applyRatio = useCallback((next: number) => {
    ratioRef.current = next;
    setRatio(next);
  }, []);

  useImperativeHandle(sheetRef, () => ({
    present: () => {
      applyRatio(LOW);
      setOpen(true);
    },
    dismiss: () => {
      setOpen(false);
    },
    snapToIndex: (index) => {
      applyRatio(index >= 1 ? HIGH : LOW);
      setOpen(true);
    },
  }));

  useEffect(() => {
    const node = handleRef.current;
    if (!open || node == null) {
      return;
    }
    const onPointerDown = (event: PointerEvent) => {
      event.preventDefault();
      const origin = ratioRef.current;
      const startY = event.clientY;
      let lastY = startY;
      const onMove = (moveEvent: PointerEvent) => {
        lastY = moveEvent.clientY;
        const height = Math.max(window.innerHeight, 1);
        applyRatio(clamp(origin - (moveEvent.clientY - startY) / height, 0.28, HIGH));
      };
      const onUp = () => {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        const projected = origin - (lastY - startY) / Math.max(window.innerHeight, 1);
        if (projected < 0.36) {
          setOpen(false);
          return;
        }
        applyRatio(projected >= (LOW + HIGH) / 2 ? HIGH : LOW);
      };
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
    };
    node.addEventListener("pointerdown", onPointerDown);
    return () => {
      node.removeEventListener("pointerdown", onPointerDown);
    };
  }, [applyRatio, open]);

  if (!open) {
    return null;
  }

  return createPortal(
    <View accessibilityViewIsModal pointerEvents="box-none" style={styles.overlay}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="关闭弹层"
        onPress={() => setOpen(false)}
        style={styles.backdrop}
      />
      <View accessibilityLabel="底部弹层面板" style={[styles.sheet, { height: `${ratio * 100}%` }]}>
        <View
          ref={(node) => {
            handleRef.current = node as unknown as DragNode | null;
          }}
          accessibilityLabel="拖拽弹层"
          style={styles.handleHit}
        >
          <View style={styles.handle} />
        </View>
        <View style={{ paddingBottom: insets.bottom }}>
          <PlaygroundSheetBody
            onExpand={() => applyRatio(HIGH)}
            onHalf={() => applyRatio(LOW)}
            onClose={() => setOpen(false)}
          />
        </View>
      </View>
    </View>,
    document.body,
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    zIndex: 1000,
  },
  backdrop: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: "rgba(28, 25, 23, 0.45)",
  },
  sheet: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.card,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: "hidden",
  },
  handleHit: {
    alignItems: "center",
    paddingTop: 10,
    paddingBottom: 12,
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.line,
  },
});
