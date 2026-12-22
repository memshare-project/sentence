import { useMemo } from "react";
import { StyleSheet, View } from "react-native";

/**
 * 纯 React Native 实现的平滑波浪下划线：通过交替半圆弧衔接形成连续正弦波，
 * 无需 react-native-svg 即可在 iOS / Android / Web 保持一致渲染。
 */
export function WavyUnderline({
  width,
  color,
  strokeWidth = 1.35,
  waveWidth = 5,
  height = 4,
}: {
  width: number;
  color: string;
  strokeWidth?: number;
  waveWidth?: number;
  height?: number;
}) {
  const safeWidth = Math.max(waveWidth * 2, Math.round(width));
  const step = Math.max(2.4, waveWidth - strokeWidth);
  const count = Math.max(2, Math.ceil(safeWidth / step));

  const indices = useMemo(() => Array.from({ length: count }, (_, index) => index), [count]);

  const clipHeight = waveWidth / 2;
  const totalHeight = Math.max(height, waveWidth - strokeWidth * 0.6);
  const circleDiameter = waveWidth;

  return (
    <View style={[styles.waveClip, { width: safeWidth, height: totalHeight }]} pointerEvents="none">
      {indices.map((index) => {
        const up = index % 2 === 0;
        const left = index * step;
        return (
          <View
            key={index}
            style={[
              styles.arcMask,
              {
                left,
                top: up ? 0 : totalHeight - clipHeight,
                width: waveWidth,
                height: clipHeight,
              },
            ]}
          >
            <View
              style={{
                position: "absolute",
                left: 0,
                top: up ? 0 : clipHeight - circleDiameter,
                width: circleDiameter,
                height: circleDiameter,
                borderRadius: circleDiameter / 2,
                borderWidth: strokeWidth,
                borderColor: color,
              }}
            />
          </View>
        );
      })}
    </View>
  );
}

/**
 * 纯 React Native 虚线下划线，避免单边 borderStyle: "dashed" 在原生端表现不一致。
 */
export function DashedUnderline({
  width,
  color,
  dashWidth = 3.5,
  gap = 2,
  thickness = 1.5,
}: {
  width: number;
  color: string;
  dashWidth?: number;
  gap?: number;
  thickness?: number;
}) {
  const safeWidth = Math.max(dashWidth * 2, Math.round(width));
  const count = Math.max(2, Math.floor((safeWidth + gap) / (dashWidth + gap)));
  const indices = useMemo(() => Array.from({ length: count }, (_, index) => index), [count]);

  return (
    <View style={[styles.dashRow, { width: safeWidth, gap }]} pointerEvents="none">
      {indices.map((index) => (
        <View
          key={index}
          style={{
            width: dashWidth,
            height: thickness,
            borderRadius: thickness / 2,
            backgroundColor: color,
          }}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  waveClip: {
    position: "relative",
    overflow: "hidden",
  },
  arcMask: {
    position: "absolute",
    overflow: "hidden",
  },
  dashRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
});
