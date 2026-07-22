import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useTheme } from "../context/ThemeContext";
import { RADIUS } from "../constants/theme";

export default function ContactAvatar({ name, size = 40 }) {
  const { colors } = useTheme();
  return (
    <View style={[styles.circle, { width: size, height: size, borderRadius: size / 2, backgroundColor: colors.primary }]}>
      <Text style={[styles.letter, { fontSize: size * 0.4 }]}>{name?.charAt(0)?.toUpperCase() || "?"}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: { alignItems: "center", justifyContent: "center" },
  letter: { color: "#fff", fontWeight: "700" },
});
