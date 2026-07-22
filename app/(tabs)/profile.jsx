import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, Pressable, Image, TextInput, Alert } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Header from "../../components/Header";
import { useSurvey } from "../../context/SurveyContext";
import { useTheme } from "../../context/ThemeContext";
import { SPACING, RADIUS, SHADOW_SM } from "../../constants/theme";

function Row({ label, value }) {
  const { colors } = useTheme();
  return (
    <View style={styles.row}>
      <Text style={[styles.rowLabel, { color: colors.textMuted }]}>{label}</Text>
      <Text style={[styles.rowValue, { color: colors.text }]}>{value}</Text>
    </View>
  );
}

export default function Profile() {
  const router = useRouter();
  const { student, surveys, updateAvatarUrl } = useSurvey();
  const { colors } = useTheme();
  const [urlInput, setUrlInput] = useState(student.avatarUrl || "");
  const [isEditingUrl, setIsEditingUrl] = useState(false);

  const high = surveys.filter((s) => s.priority === "High").length;

  const handleSaveAvatar = () => {
    if (urlInput.trim()) {
      updateAvatarUrl(urlInput.trim());
      setIsEditingUrl(false);
      Alert.alert("Success", "Profile image updated successfully!");
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Header title="Profile" subtitle="Field Survey Executive" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={[styles.card, { backgroundColor: colors.bgCard, borderColor: colors.border }]}>
          <View style={styles.avatarBorder}>
            {student.avatarUrl ? (
              <Image source={{ uri: student.avatarUrl }} style={styles.avatarImage} />
            ) : (
              <View style={[styles.avatarFallback, { backgroundColor: colors.primary }]}>
                <Text style={styles.avatarText}>{student.name.charAt(0)}</Text>
              </View>
            )}
          </View>

          <Text style={[styles.name, { color: colors.text }]}>{student.name}</Text>
          <Text style={[styles.course, { color: colors.primary }]}>Field Survey Executive</Text>

          <Pressable
            style={[styles.editPfpBtn, { backgroundColor: colors.primarySoft }]}
            onPress={() => setIsEditingUrl(!isEditingUrl)}
          >
            <Ionicons name="image-outline" size={16} color={colors.primary} />
            <Text style={[styles.editPfpText, { color: colors.primary }]}>
              {isEditingUrl ? "Close Cloudinary Link Input" : "Update Cloudinary PFP Link"}
            </Text>
          </Pressable>

          {isEditingUrl && (
            <View style={styles.urlInputBox}>
              <TextInput
                style={[styles.input, { backgroundColor: colors.bgAlt, color: colors.text, borderColor: colors.border }]}
                value={urlInput}
                onChangeText={setUrlInput}
                placeholder="Paste Cloudinary Image URL"
                placeholderTextColor={colors.textLight}
                autoCapitalize="none"
              />
              <Pressable style={[styles.saveBtn, { backgroundColor: colors.primary }]} onPress={handleSaveAvatar}>
                <Text style={styles.saveBtnText}>Save PFP</Text>
              </Pressable>
            </View>
          )}

          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <Row label="Executive ID" value="FSE-2026-90" />
          <Row label="Program" value={student.college} />
          <Row label="Total Surveys" value={String(surveys.length)} />
          <Row label="High Priority" value={String(high)} />
        </View>

        <Text style={[styles.sectionTitle, { color: colors.text }]}>App Modules</Text>
        <View style={styles.moduleGrid}>
          {[
            ["home", "Dashboard"],
            ["add-circle", "Create Survey"],
            ["camera", "Camera"],
            ["location", "Location"],
            ["people", "Contacts"],
            ["clipboard", "Clipboard"],
            ["document-text", "Preview"],
            ["time", "History"],
          ].map(([icon, label]) => (
            <View key={label} style={[styles.moduleChip, { backgroundColor: colors.bgCard, borderColor: colors.border }]}>
              <Ionicons name={icon} size={16} color={colors.primary} />
              <Text style={[styles.moduleChipText, { color: colors.text }]}>{label}</Text>
            </View>
          ))}
        </View>

        <Pressable style={[styles.settingsBtn, { backgroundColor: colors.primarySoft }]} onPress={() => router.push("/settings")}>
          <Ionicons name="settings-outline" size={18} color={colors.primary} />
          <Text style={[styles.settingsBtnText, { color: colors.primary }]}>Open Settings</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: SPACING.lg, paddingBottom: 100 },
  card: { borderRadius: RADIUS.xl, padding: 22, alignItems: "center", marginBottom: 24, borderWidth: 1, ...SHADOW_SM },
  avatarBorder: { width: 90, height: 90, borderRadius: 45, borderWidth: 3, borderColor: "#C58A00", overflow: "hidden", marginBottom: 12 },
  avatarImage: { width: "100%", height: "100%", borderRadius: 45 },
  avatarFallback: { width: "100%", height: "100%", alignItems: "center", justifyContent: "center" },
  avatarText: { color: "#fff", fontSize: 32, fontWeight: "800" },
  name: { fontSize: 22, fontWeight: "800", marginBottom: 2 },
  course: { fontSize: 14, fontWeight: "700", marginBottom: 12 },
  editPfpBtn: { flexDirection: "row", alignItems: "center", gap: 6, paddingVertical: 8, paddingHorizontal: 16, borderRadius: RADIUS.full, marginBottom: 12 },
  editPfpText: { fontSize: 13, fontWeight: "700" },
  urlInputBox: { width: "100%", gap: 8, marginBottom: 12 },
  input: { borderWidth: 1, borderRadius: RADIUS.sm, paddingHorizontal: 12, paddingVertical: 10, fontSize: 13 },
  saveBtn: { paddingVertical: 10, borderRadius: RADIUS.sm, alignItems: "center" },
  saveBtnText: { color: "#fff", fontWeight: "700", fontSize: 13 },
  divider: { height: 1, width: "100%", marginVertical: 14 },
  row: { flexDirection: "row", justifyContent: "space-between", width: "100%", paddingVertical: 8 },
  rowLabel: { fontSize: 13 },
  rowValue: { fontSize: 13, fontWeight: "700" },
  sectionTitle: { fontSize: 17, fontWeight: "800", marginBottom: 12 },
  moduleGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 24 },
  moduleChip: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 12, paddingVertical: 9, borderRadius: RADIUS.full, borderWidth: 1 },
  moduleChipText: { fontSize: 12, fontWeight: "600" },
  settingsBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, paddingVertical: 14, borderRadius: RADIUS.md },
  settingsBtnText: { fontWeight: "700", fontSize: 14 },
});

