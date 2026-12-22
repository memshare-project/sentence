import { StyleSheet, View } from "react-native";

export function CheckIcon({ color, size = 14 }: { color: string; size?: number }) {
  const width = size * 0.46;
  const height = size * 0.82;
  return (
    <View style={[styles.box, { width: size, height: size }]}>
      <View
        style={{
          width,
          height,
          borderRightWidth: 1.8,
          borderBottomWidth: 1.8,
          borderColor: color,
          transform: [{ rotate: "40deg" }, { translateY: -size * 0.08 }],
        }}
      />
    </View>
  );
}

export function ChevronIcon({
  color,
  direction = "down",
  size = 12,
}: {
  color: string;
  direction?: "up" | "down" | "left";
  size?: number;
}) {
  const side = size * 0.56;
  const rotate = direction === "up" ? "-135deg" : direction === "left" ? "135deg" : "45deg";
  const offsetY = direction === "up" ? size * 0.1 : direction === "down" ? -size * 0.1 : 0;
  return (
    <View style={[styles.box, { width: size, height: size }]}>
      <View
        style={{
          width: side,
          height: side,
          borderRightWidth: 1.6,
          borderBottomWidth: 1.6,
          borderColor: color,
          transform: [{ translateY: offsetY }, { rotate }],
        }}
      />
    </View>
  );
}

export function SlidersIcon({ color, size = 15 }: { color: string; size?: number }) {
  const rows = [
    { key: "top", knobLeft: 0.25 },
    { key: "mid", knobLeft: 0.65 },
    { key: "bot", knobLeft: 0.35 },
  ];
  return (
    <View style={[styles.slidersBox, { width: size, height: size }]}>
      {rows.map((row) => (
        <View key={row.key} style={styles.sliderTrackWrap}>
          <View style={[styles.sliderTrack, { backgroundColor: color }]} />
          <View
            style={[
              styles.sliderKnob,
              {
                backgroundColor: color,
                left: Math.round((size - 3) * row.knobLeft),
              },
            ]}
          />
        </View>
      ))}
    </View>
  );
}

export function MoonIcon({
  color,
  cutoutColor,
  size = 18,
}: {
  color: string;
  cutoutColor: string;
  size?: number;
}) {
  const outer = Math.round(size * 0.78);
  const inner = Math.round(outer * 0.88);
  return (
    <View style={[styles.box, { width: size, height: size }]}>
      <View
        style={{
          width: outer,
          height: outer,
          borderRadius: outer / 2,
          backgroundColor: color,
          overflow: "hidden",
        }}
      >
        <View
          style={{
            position: "absolute",
            width: inner,
            height: inner,
            borderRadius: inner / 2,
            backgroundColor: cutoutColor,
            top: -Math.round(outer * 0.16),
            right: -Math.round(outer * 0.28),
          }}
        />
      </View>
    </View>
  );
}

export function SunIcon({ color, size = 18 }: { color: string; size?: number }) {
  const core = size * 0.44;
  const angles = [0, 45, 90, 135, 180, 225, 270, 315];
  const radius = size * 0.38;
  return (
    <View style={[styles.box, { width: size, height: size }]}>
      <View
        style={{
          width: core,
          height: core,
          borderRadius: core / 2,
          borderWidth: 1.5,
          borderColor: color,
        }}
      />
      {angles.map((deg) => (
        <View
          key={deg}
          style={{
            position: "absolute",
            width: 1.5,
            height: 2.8,
            borderRadius: 1,
            backgroundColor: color,
            transform: [{ rotate: `${deg}deg` }, { translateY: -radius }],
          }}
        />
      ))}
    </View>
  );
}

export function PlayPauseIcon({
  playing,
  color,
  size = 12,
}: {
  playing: boolean;
  color: string;
  size?: number;
}) {
  if (playing) {
    const barW = Math.max(2, Math.round(size * 0.22));
    const barH = Math.round(size * 0.78);
    return (
      <View style={[styles.pauseRow, { width: size, height: size }]}>
        <View style={{ width: barW, height: barH, borderRadius: 1, backgroundColor: color }} />
        <View style={{ width: barW, height: barH, borderRadius: 1, backgroundColor: color }} />
      </View>
    );
  }
  const half = size * 0.38;
  return (
    <View style={[styles.box, { width: size, height: size }]}>
      <View
        style={{
          width: 0,
          height: 0,
          marginLeft: 2,
          borderTopWidth: half,
          borderBottomWidth: half,
          borderLeftWidth: size * 0.62,
          borderTopColor: "transparent",
          borderBottomColor: "transparent",
          borderLeftColor: color,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    alignItems: "center",
    justifyContent: "center",
  },
  slidersBox: {
    justifyContent: "space-between",
    paddingVertical: 1.5,
  },
  sliderTrackWrap: {
    height: 3.5,
    justifyContent: "center",
  },
  sliderTrack: {
    height: 1.3,
    borderRadius: 1,
  },
  sliderKnob: {
    position: "absolute",
    width: 3,
    height: 3.5,
    borderRadius: 1,
  },
  pauseRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 2.5,
  },
});
