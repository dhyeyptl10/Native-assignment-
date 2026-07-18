import React, { FC } from "react";
import { View, Text, StyleSheet, ScrollView, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Header from "../../components/Header";
import { useSurvey } from "../../context/SurveyContext";
import { COLORS, SPACING, RADIUS, SHADOW_SM } from "../../constants/theme";

interface RowProps {
  label: string;
  value: string;
}

const Row: FC<RowProps> = ({ label, value }) => {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
};

const Profile: FC = () => {
  const router = useRouter();
  const { student, surveys } = useSurvey();
  const high = surveys.filter((s) => s.priority === "High").length;

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bgLight }}>
      <Header title="Profile" subtitle="Student & app details" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{student.name.charAt(0)}</Text>
          </View>
          <Text style={styles.name}>{student.name}</Text>
          <Text style={styles.course}>{student.course}</Text>

          <View style={styles.divider} />

          <Row label="Enrollment No." value={student.enrollment} />
          <Row label="Program" value={student.college} />
          <Row label="Total Surveys" value={String(surveys.length)} />
          <Row label="High Priority" value={String(high)} />
        </View>

        <Text style={styles.sectionTitle}>App Modules</Text>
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
            <View key={label} style={styles.moduleChip}>
              <Ionicons name={icon as any} size={16} color={COLORS.primary} />
              <Text style={styles.moduleChipText}>{label}</Text>
            </View>
          ))}
        </View>

        <Pressable
          style={styles.settingsBtn}
          onPress={() => router.push("/settings")}
        >
          <Ionicons name="settings-outline" size={18} color={COLORS.primary} />
          <Text style={styles.settingsBtnText}>Open Settings</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  content: { padding: SPACING.lg, paddingBottom: SPACING.xl },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: 22,
    alignItems: "center",
    marginTop: -22,
    marginBottom: 24,
    ...SHADOW_SM,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  avatarText: { color: "#fff", fontSize: 28, fontWeight: "700" },
  name: { fontSize: 18, fontWeight: "700", color: COLORS.text },
  course: { fontSize: 13, color: COLORS.textMuted, marginTop: 2, marginBottom: 6 },
  divider: { height: 1, backgroundColor: COLORS.border, width: "100%", marginVertical: 14 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    paddingVertical: 8,
  },
  rowLabel: { fontSize: 13, color: COLORS.textMuted },
  rowValue: { fontSize: 13, fontWeight: "700", color: COLORS.text },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: 12,
  },
  moduleGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 24 },
  moduleChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: COLORS.surface,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  moduleChipText: { fontSize: 12, fontWeight: "600", color: COLORS.text },
  settingsBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: COLORS.primarySoft,
    paddingVertical: 14,
    borderRadius: RADIUS.sm,
  },
  settingsBtnText: {
    color: COLORS.primary,
    fontWeight: "700",
    fontSize: 14,
  },
});

export default Profile;
