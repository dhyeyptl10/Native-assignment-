import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../context/ThemeContext";
import { RADIUS, SHADOW_SM } from "../constants/theme";

export default function QuickActionCard({ icon, label, color = "#7C3AED", bg = "rgba(124,58,237,0.18)", onPress }) {
  const { colors } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.bgCard, borderColor: color + "1A", shadowColor: color },
        pressed && { transform: [{ scale: 0.95 }], opacity: 0.9 },
      ]}
    >
      <View style={[styles.iconWrap, { backgroundColor: bg }]}>
        <Ionicons name={icon} size={22} color={color} />
      </View>
      <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { flexBasis: "47%", borderRadius: RADIUS.md, padding: 18, marginBottom: 14, borderWidth: 1, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.07, shadowRadius: 12, elevation: 3 },
  iconWrap: { width: 44, height: 44, borderRadius: RADIUS.sm, alignItems: "center", justifyContent: "center", marginBottom: 12 },
  label: { fontSize: 14, fontWeight: "700" },
});
