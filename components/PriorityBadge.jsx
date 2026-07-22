import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { PRIORITY_COLORS, RADIUS } from "../constants/theme";

export default function PriorityBadge({ priority }) {
  const c = PRIORITY_COLORS[priority] || PRIORITY_COLORS.Medium;
  return (
    <View style={[styles.badge, { backgroundColor: c.bg }]}>
      <Text style={[styles.text, { color: c.text }]}>{priority}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { paddingHorizontal: 9, paddingVertical: 3, borderRadius: RADIUS.full },
  text: { fontSize: 11, fontWeight: "700" },
});
