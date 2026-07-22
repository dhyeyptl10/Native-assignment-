import React from "react";
import { View, Text, StyleSheet, ScrollView, Image, Pressable, Alert } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Header from "../components/Header";
import PriorityBadge from "../components/PriorityBadge";
import { useSurvey } from "../context/SurveyContext";
import { useTheme } from "../context/ThemeContext";
import { SPACING, RADIUS, SHADOW_SM } from "../constants/theme";

function Detail({ icon, label, value }) {
  const { colors } = useTheme();
  return (
    <View style={[styles.detailRow, { borderTopColor: colors.border }]}>
      <Ionicons name={icon} size={16} color={colors.primary} style={{ marginTop: 2 }} />
      <View style={{ flex: 1, marginLeft: 10 }}>
        <Text style={[styles.detailLabel, { color: colors.textMuted }]}>{label}</Text>
        <Text style={[styles.detailValue, { color: colors.text }]}>{value}</Text>
      </View>
    </View>
  );
}

export default function Preview() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { draft, surveys, addSurvey, resetDraft } = useSurvey();
  const { colors } = useTheme();

  const isDraftMode = params.draft === "1";
  const survey = isDraftMode ? draft : (surveys.find((s) => s.id === params.id) || draft);

  function handleSubmit() {
    if (!survey.siteName || !survey.clientName) { Alert.alert("Incomplete", "Please complete the survey details before submitting."); return; }
    addSurvey({ ...survey });
    resetDraft();
    Alert.alert("Survey submitted", "Your survey has been saved successfully.", [{ text: "OK", onPress: () => router.replace("/(tabs)/history") }]);
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Header title="Survey Preview" subtitle="Review before submit" />
      <ScrollView contentContainerStyle={styles.content}>
        {survey.photoUri
          ? <Image source={{ uri: survey.photoUri }} style={styles.photo} />
          : <View style={[styles.photo, styles.photoPlaceholder, { backgroundColor: colors.bgAlt }]}>
              <Ionicons name="image-outline" size={32} color={colors.textLight} />
              <Text style={[styles.photoPlaceholderText, { color: colors.textLight }]}>No photo attached</Text>
            </View>
        }
        <View style={[styles.card, { backgroundColor: colors.bgCard }]}>
          <View style={styles.titleRow}>
            <Text style={[styles.siteName, { color: colors.text }]}>{survey.siteName || "Untitled Site"}</Text>
            <PriorityBadge priority={survey.priority || "Medium"} />
          </View>
          <Text style={[styles.surveyId, { color: colors.textLight }]}>{survey.id}</Text>
          <Detail icon="business-outline" label="Client" value={survey.clientName || "—"} />
          <Detail icon="document-text-outline" label="Description" value={survey.description || "—"} />
          <Detail icon="calendar-outline" label="Date" value={survey.date || "—"} />
          <Detail icon="location-outline" label="Location" value={survey.location ? `${survey.location.latitude.toFixed(5)}, ${survey.location.longitude.toFixed(5)}` : "Not set"} />
          <Detail icon="person-outline" label="Contact" value={survey.contact ? `${survey.contact.name} · ${survey.contact.number}` : "Not linked"} />
          <Detail icon="reader-outline" label="Notes" value={survey.notes || "No notes added"} />
        </View>
        {isDraftMode && (
          <View style={styles.actionsRow}>
            <Pressable style={[styles.actionBtn, { backgroundColor: colors.primarySoft }]} onPress={() => router.push("/(tabs)/new-survey")}>
              <Ionicons name="create-outline" size={18} color={colors.primary} />
              <Text style={[styles.actionBtnText, { color: colors.primary }]}>Edit Survey</Text>
            </Pressable>
            <Pressable style={[styles.actionBtn, { backgroundColor: colors.success }]} onPress={handleSubmit}>
              <Ionicons name="checkmark-circle-outline" size={18} color="#fff" />
              <Text style={[styles.actionBtnText, { color: "#fff" }]}>Submit Survey</Text>
            </Pressable>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: SPACING.lg, paddingBottom: SPACING.xl },
  photo: { width: "100%", height: 200, borderRadius: RADIUS.md, marginBottom: 16 },
  photoPlaceholder: { alignItems: "center", justifyContent: "center", gap: 6 },
  photoPlaceholderText: { fontSize: 13 },
  card: { borderRadius: RADIUS.md, padding: 18, ...SHADOW_SM },
  titleRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 },
  siteName: { fontSize: 19, fontWeight: "800", flex: 1, marginRight: 8 },
  surveyId: { fontSize: 12, marginBottom: 16 },
  detailRow: { flexDirection: "row", paddingVertical: 9, borderTopWidth: 1 },
  detailLabel: { fontSize: 11, textTransform: "uppercase", letterSpacing: 0.4, marginBottom: 2 },
  detailValue: { fontSize: 14, fontWeight: "500" },
  actionsRow: { flexDirection: "row", gap: 10, marginTop: 20 },
  actionBtn: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, paddingVertical: 14, borderRadius: RADIUS.sm },
  actionBtnText: { fontWeight: "700", fontSize: 14 },
});
