import React, { FC } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, RADIUS, SHADOW_SM } from "../constants/theme";

interface PriorityBadgeProps {
  priority: string;
}

const PriorityBadge: FC<PriorityBadgeProps> = ({ priority }) => {
  const PRIORITY_COLORS: Record<string, { bg: string; text: string }> = {
    High: { bg: "#FEE2E2", text: "#DC2626" },
    Medium: { bg: "#FEF3C7", text: "#D97706" },
    Low: { bg: "#DCFCE7", text: "#16A34A" },
  };

  const colors = PRIORITY_COLORS[priority] || PRIORITY_COLORS.Medium;

  return (
    <View style={[styles.badge, { backgroundColor: colors.bg }]}>
      <Text style={[styles.text, { color: colors.text }]}>{priority}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
    alignSelf: "flex-start",
  },
  text: {
    fontSize: 12,
    fontWeight: "700",
  },
});

export default PriorityBadge;
