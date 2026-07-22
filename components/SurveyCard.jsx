import React from "react";
import { View, Text, StyleSheet, Pressable, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../context/ThemeContext";
import { RADIUS, SHADOW_SM, PRIORITY_COLORS } from "../constants/theme";
import PriorityBadge from "./PriorityBadge";

export default function SurveyCard({ survey, onPress, onDelete }) {
  const { colors } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.bgCard, borderColor: colors.border },
        pressed && { transform: [{ scale: 0.98 }], opacity: 0.95 },
      ]}
    >
      <View style={styles.thumbWrap}>
        {survey.photoUri ? (
          <Image source={{ uri: survey.photoUri }} style={styles.thumb} />
        ) : (
          <View style={[styles.thumb, styles.thumbPlaceholder, { backgroundColor: colors.bgAlt, borderColor: colors.border }]}>
            <Ionicons name="image-outline" size={22} color={colors.textLight} />
          </View>
        )}
      </View>
      <View style={styles.info}>
        <View style={styles.siteHeaderRow}>
          <Text style={[styles.site, { color: colors.text }]} numberOfLines={1}>{survey.siteName || "Untitled Site"}</Text>
        </View>
        <View style={styles.subRow}>
          <Text style={[styles.client, { color: colors.textMuted }]} numberOfLines={1}>{survey.clientName || "No client"}</Text>
          <PriorityBadge priority={survey.priority} />
        </View>
        <View style={styles.metaRow}>
          <Ionicons name="calendar-outline" size={13} color={colors.textLight} />
          <Text style={[styles.meta, { color: colors.textLight }]}>{survey.date}</Text>
          <Text style={[styles.dot, { color: colors.textLight }]}>•</Text>
          <Text style={[styles.meta, { color: colors.textLight }]}>{survey.id}</Text>
        </View>
      </View>
      {onDelete && (
        <Pressable onPress={onDelete} hitSlop={10} style={[styles.deleteBtn, { backgroundColor: colors.dangerSoft }]}>
          <Ionicons name="trash-outline" size={16} color="#EF4444" />
        </Pressable>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: "row", borderRadius: RADIUS.lg, padding: 12, marginBottom: 12, alignItems: "center", borderWidth: 1, ...SHADOW_SM },
  thumbWrap: { marginRight: 12 },
  thumb: { width: 56, height: 56, borderRadius: RADIUS.sm },
  thumbPlaceholder: { alignItems: "center", justifyContent: "center", borderWidth: 1 },
  info: { flex: 1 },
  siteHeaderRow: { marginBottom: 2 },
  site: { fontSize: 15, fontWeight: "800", letterSpacing: -0.2 },
  subRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 4 },
  client: { fontSize: 13, fontWeight: "500", flex: 1, marginRight: 6 },
  metaRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  meta: { fontSize: 11, fontWeight: "500" },
  dot: { marginHorizontal: 2, fontSize: 11 },
  deleteBtn: { marginLeft: 6, width: 34, height: 34, borderRadius: RADIUS.xs, alignItems: "center", justifyContent: "center" },
});
