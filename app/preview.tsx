import React, { FC } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Pressable,
  Alert,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Header from "../components/Header";
import PriorityBadge from "../components/PriorityBadge";
import { useSurvey, Survey } from "../context/SurveyContext";
import { COLORS, SPACING, RADIUS, SHADOW_SM } from "../constants/theme";

interface DetailProps {
  icon: string;
  label: string;
  value: string;
}

const Detail: FC<DetailProps> = ({ icon, label, value }) => {
  return (
    <View style={styles.detailRow}>
      <Ionicons
        name={icon as any}
        size={16}
        color={COLORS.primary}
        style={{ marginTop: 2 }}
      />
      <View style={{ flex: 1, marginLeft: 10 }}>
        <Text style={styles.detailLabel}>{label}</Text>
        <Text style={styles.detailValue}>{value}</Text>
      </View>
    </View>
  );
};

const Preview: FC = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { draft, surveys, addSurvey, resetDraft } = useSurvey();

  const isDraftMode = params.draft === "1";
  const survey: Partial<Survey> = isDraftMode
    ? draft
    : surveys.find((s) => s.id === params.id) || draft;

  function handleSubmit(): void {
    if (!survey.siteName || !survey.clientName) {
      Alert.alert(
        "Incomplete",
        "Please complete the survey details before submitting."
      );
      return;
    }
    addSurvey({ ...survey } as Omit<Survey, "createdAt">);
    resetDraft();
    Alert.alert(
      "Survey submitted",
      "Your survey has been saved successfully.",
      [{ text: "OK", onPress: () => router.replace("/(tabs)/history") }]
    );
  }

  function handleEdit(): void {
    router.push("/(tabs)/new-survey");
  }

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bgLight }}>
      <Header
        title="Survey Preview"
        subtitle="Module 7 · Review before submit"
      />
      <ScrollView contentContainerStyle={styles.content}>
        {survey.photoUri ? (
          <Image source={{ uri: survey.photoUri }} style={styles.photo} />
        ) : (
          <View style={[styles.photo, styles.photoPlaceholder]}>
            <Ionicons name="image-outline" size={32} color={COLORS.textLight} />
            <Text style={styles.photoPlaceholderText}>No photo attached</Text>
          </View>
        )}

        <View style={styles.card}>
          <View style={styles.titleRow}>
            <Text style={styles.siteName}>
              {survey.siteName || "Untitled Site"}
            </Text>
            <PriorityBadge priority={survey.priority || "Medium"} />
          </View>
          <Text style={styles.surveyId}>{survey.id}</Text>

          <Detail icon="business-outline" label="Client" value={survey.clientName || "—"} />
          <Detail
            icon="document-text-outline"
            label="Description"
            value={survey.description || "—"}
          />
          <Detail icon="calendar-outline" label="Date" value={survey.date || "—"} />
          <Detail
            icon="location-outline"
            label="Location"
            value={
              survey.location
                ? `${survey.location.latitude.toFixed(5)}, ${survey.location.longitude.toFixed(5)}`
                : "Not set"
            }
          />
          <Detail
            icon="person-outline"
            label="Contact"
            value={
              survey.contact
                ? `${survey.contact.name} · ${survey.contact.number}`
                : "Not linked"
            }
          />
          <Detail
            icon="reader-outline"
            label="Notes"
            value={survey.notes || "No notes added"}
          />
        </View>

        {isDraftMode && (
          <View style={styles.actionsRow}>
            <Pressable
              style={[styles.actionBtn, styles.editBtn]}
              onPress={handleEdit}
            >
              <Ionicons
                name="create-outline"
                size={18}
                color={COLORS.primary}
              />
              <Text style={[styles.actionBtnText, { color: COLORS.primary }]}>
                Edit Survey
              </Text>
            </Pressable>
            <Pressable
              style={[styles.actionBtn, styles.submitBtn]}
              onPress={handleSubmit}
            >
              <Ionicons
                name="checkmark-circle-outline"
                size={18}
                color="#fff"
              />
              <Text style={[styles.actionBtnText, { color: "#fff" }]}>
                Submit Survey
              </Text>
            </Pressable>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  content: { padding: SPACING.lg, paddingBottom: SPACING.xl },
  photo: { width: "100%", height: 200, borderRadius: RADIUS.md, marginBottom: 16 },
  photoPlaceholder: {
    backgroundColor: COLORS.surfaceAlt,
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  photoPlaceholderText: { color: COLORS.textLight, fontSize: 13 },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: 18,
    ...SHADOW_SM,
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 4,
  },
  siteName: {
    fontSize: 19,
    fontWeight: "800",
    color: COLORS.text,
    flex: 1,
    marginRight: 8,
  },
  surveyId: { fontSize: 12, color: COLORS.textLight, marginBottom: 16 },
  detailRow: { flexDirection: "row", paddingVertical: 9, borderTopWidth: 1, borderTopColor: COLORS.border },
  detailLabel: {
    fontSize: 11,
    color: COLORS.textMuted,
    textTransform: "uppercase",
    letterSpacing: 0.4,
    marginBottom: 2,
  },
  detailValue: { fontSize: 14, color: COLORS.text, fontWeight: "500" },
  actionsRow: { flexDirection: "row", gap: 10, marginTop: 20 },
  actionBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 14,
    borderRadius: RADIUS.sm,
  },
  editBtn: { backgroundColor: COLORS.primarySoft },
  submitBtn: { backgroundColor: COLORS.success },
  actionBtnText: { fontWeight: "700", fontSize: 14 },
});

export default Preview;
