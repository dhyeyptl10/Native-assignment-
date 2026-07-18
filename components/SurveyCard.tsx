import React, { FC } from "react";
import { View, Text, StyleSheet, Pressable, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, RADIUS, SHADOW_SM } from "../constants/theme";
import { Survey } from "../context/SurveyContext";
import PriorityBadge from "./PriorityBadge";

interface SurveyCardProps {
  survey: Survey;
  onPress?: () => void;
  onDelete?: () => void;
}

const SurveyCard: FC<SurveyCardProps> = ({ survey, onPress, onDelete }) => {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.85 }]}
    >
      <View style={styles.thumbWrap}>
        {survey.photoUri ? (
          <Image source={{ uri: survey.photoUri }} style={styles.thumb} />
        ) : (
          <View style={[styles.thumb, styles.thumbPlaceholder]}>
            <Ionicons name="image-outline" size={22} color={COLORS.textLight} />
          </View>
        )}
      </View>
      <View style={styles.info}>
        <View style={styles.topRow}>
          <Text style={styles.site} numberOfLines={1}>
            {survey.siteName || "Untitled Site"}
          </Text>
          <PriorityBadge priority={survey.priority} />
        </View>
        <Text style={styles.client} numberOfLines={1}>
          {survey.clientName || "No client"}
        </Text>
        <View style={styles.metaRow}>
          <Ionicons name="calendar-outline" size={13} color={COLORS.textMuted} />
          <Text style={styles.meta}>{survey.date}</Text>
          <Text style={styles.dot}>•</Text>
          <Text style={styles.meta}>{survey.id}</Text>
        </View>
      </View>
      {onDelete && (
        <Pressable onPress={onDelete} hitSlop={10} style={styles.deleteBtn}>
          <Ionicons name="trash-outline" size={18} color={COLORS.danger} />
        </Pressable>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: 12,
    marginBottom: 12,
    alignItems: "center",
    ...SHADOW_SM,
  },
  thumbWrap: { marginRight: 12 },
  thumb: {
    width: 56,
    height: 56,
    borderRadius: RADIUS.sm,
  },
  thumbPlaceholder: {
    backgroundColor: COLORS.surfaceAlt,
    alignItems: "center",
    justifyContent: "center",
  },
  info: { flex: 1 },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 3,
  },
  site: { fontSize: 15, fontWeight: "700", color: COLORS.text, flex: 1, marginRight: 8 },
  client: { fontSize: 13, color: COLORS.textMuted, marginBottom: 4 },
  metaRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  meta: { fontSize: 12, color: COLORS.textLight },
  dot: { color: COLORS.textLight, marginHorizontal: 2 },
  deleteBtn: {
    marginLeft: 8,
    width: 34,
    height: 34,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.dangerSoft,
    alignItems: "center",
    justifyContent: "center",
  },
});

export default SurveyCard;
