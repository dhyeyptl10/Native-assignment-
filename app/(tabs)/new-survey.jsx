import React from "react";
import { View, Text, StyleSheet, ScrollView, TextInput, Pressable, Alert } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Header from "../../components/Header";
import { useSurvey } from "../../context/SurveyContext";
import { useTheme } from "../../context/ThemeContext";
import { SPACING, RADIUS, SHADOW_SM } from "../../constants/theme";

const PRIORITIES = ["Low", "Medium", "High"];

function Field({ label, error, multiline, ...props }) {
  const { colors } = useTheme();
  return (
    <View style={{ marginBottom: 16 }}>
      <Text style={[styles.label, { color: colors.textMuted }]}>{label}</Text>
      <TextInput {...props} multiline={multiline} placeholderTextColor={colors.textLight}
        style={[styles.input, { backgroundColor: colors.bgCard, borderColor: error ? "#EF4444" : colors.border, color: colors.text }, multiline && { height: 90, textAlignVertical: "top" }]}
      />
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

function LinkedChip({ icon, label, done, onPress }) {
  const { colors } = useTheme();
  return (
    <Pressable style={[styles.linkedChip, { backgroundColor: done ? colors.successSoft : colors.bgCard, borderColor: done ? colors.success : colors.border }]} onPress={onPress}>
      <Ionicons name={icon} size={16} color={done ? colors.success : colors.primary} />
      <Text style={[styles.linkedChipText, { color: done ? colors.success : colors.primary }]} numberOfLines={1}>{label}</Text>
    </Pressable>
  );
}

export default function NewSurvey() {
  const router = useRouter();
  const { draft, updateDraft, resetDraft } = useSurvey();
  const { colors } = useTheme();
  const [errors, setErrors] = React.useState({});

  function validate() {
    const e = {};
    if (!draft.siteName?.trim()) e.siteName = "Site name is required";
    if (!draft.clientName?.trim()) e.clientName = "Client name is required";
    if (!draft.description?.trim()) e.description = "Description is required";
    if (!draft.date?.trim()) e.date = "Date is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleContinue() {
    if (!validate()) { Alert.alert("Missing fields", "Please fill all required fields."); return; }
    router.push("/preview?draft=1");
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Header title="Create Survey" subtitle="Fill site details" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Field label="Site Name *" value={draft.siteName || ""} onChangeText={(t) => updateDraft({ siteName: t })} placeholder="e.g. Riverside Warehouse" error={errors.siteName} />
        <Field label="Client Name *" value={draft.clientName || ""} onChangeText={(t) => updateDraft({ clientName: t })} placeholder="e.g. Orbit Logistics" error={errors.clientName} />
        <Field label="Description *" value={draft.description || ""} onChangeText={(t) => updateDraft({ description: t })} placeholder="What is being inspected?" error={errors.description} multiline />

        <Text style={[styles.label, { color: colors.textMuted }]}>Priority</Text>
        <View style={styles.priorityRow}>
          {PRIORITIES.map((p) => (
            <Pressable key={p} onPress={() => updateDraft({ priority: p })}
              style={[styles.priorityChip, { backgroundColor: colors.bgCard, borderColor: colors.border }, draft.priority === p && { backgroundColor: colors.primary, borderColor: colors.primary }]}>
              <Text style={[styles.priorityChipText, { color: colors.textMuted }, draft.priority === p && { color: "#fff" }]}>{p}</Text>
            </Pressable>
          ))}
        </View>

        <Field label="Date *" value={draft.date || ""} onChangeText={(t) => updateDraft({ date: t })} placeholder="YYYY-MM-DD" error={errors.date} />

        <View style={styles.linkedRow}>
          <LinkedChip icon="camera-outline" label={draft.photoUri ? "Photo added" : "Add photo"} done={!!draft.photoUri} onPress={() => router.push("/camera")} />
          <LinkedChip icon="location-outline" label={draft.location ? "Location set" : "Add location"} done={!!draft.location} onPress={() => router.push("/location")} />
          <LinkedChip icon="person-outline" label={draft.contact ? draft.contact.name : "Link contact"} done={!!draft.contact} onPress={() => router.push("/contacts")} />
        </View>

        <Pressable style={[styles.submitBtn, { backgroundColor: colors.primary }]} onPress={handleContinue}>
          <Text style={styles.submitBtnText}>Continue to Preview</Text>
          <Ionicons name="arrow-forward" size={18} color="#fff" />
        </Pressable>
        <Pressable style={styles.resetBtn} onPress={() => { resetDraft(); setErrors({}); }}>
          <Text style={[styles.resetBtnText, { color: colors.textMuted }]}>Reset form</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: SPACING.lg, paddingBottom: 64 },
  label: { fontSize: 13, fontWeight: "600", marginBottom: 6 },
  input: { borderRadius: RADIUS.sm, paddingHorizontal: 14, paddingVertical: 12, fontSize: 15, borderWidth: 1 },
  errorText: { color: "#EF4444", fontSize: 12, marginTop: 4 },
  priorityRow: { flexDirection: "row", gap: 10, marginBottom: 16 },
  priorityChip: { paddingHorizontal: 16, paddingVertical: 9, borderRadius: RADIUS.full, borderWidth: 1 },
  priorityChipText: { fontSize: 13, fontWeight: "600" },
  linkedRow: { gap: 10, marginBottom: 24, marginTop: 4 },
  linkedChip: { flexDirection: "row", alignItems: "center", gap: 8, borderWidth: 1, borderRadius: RADIUS.sm, paddingHorizontal: 14, paddingVertical: 12 },
  linkedChipText: { fontSize: 14, fontWeight: "600" },
  submitBtn: { flexDirection: "row", borderRadius: RADIUS.sm, paddingVertical: 15, alignItems: "center", justifyContent: "center", gap: 8, ...SHADOW_SM },
  submitBtnText: { color: "#fff", fontSize: 15, fontWeight: "700" },
  resetBtn: { alignItems: "center", paddingVertical: 14 },
  resetBtnText: { fontSize: 13, fontWeight: "600" },
});
