import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, Switch, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Header from "../components/Header";
import { useSurvey } from "../context/SurveyContext";
import { useTheme } from "../context/ThemeContext";
import { SPACING, RADIUS, SHADOW_SM } from "../constants/theme";

function SettingRow({ icon, label, value, onChange, last }) {
  const { colors } = useTheme();
  return (
    <View style={[styles.settingRow, !last && { borderBottomWidth: 1, borderBottomColor: colors.border }]}>
      <View style={styles.settingLeft}>
        <Ionicons name={icon} size={18} color={colors.primary} />
        <Text style={[styles.settingLabel, { color: colors.text }]}>{label}</Text>
      </View>
      <Switch value={value} onValueChange={onChange} trackColor={{ false: colors.border, true: colors.primary }} thumbColor="#fff" />
    </View>
  );
}

function InfoRow({ label, value }) {
  const { colors } = useTheme();
  return (
    <View style={[styles.infoRow, { borderBottomColor: colors.border }]}>
      <Text style={[styles.infoLabel, { color: colors.textMuted }]}>{label}</Text>
      <Text style={[styles.infoValue, { color: colors.text }]}>{value}</Text>
    </View>
  );
}

export default function Settings() {
  const { surveys, clipboardHistory } = useSurvey();
  const { colors } = useTheme();
  const [notifications, setNotifications] = useState(true);
  const [highAccuracy, setHighAccuracy] = useState(true);
  const [autoSave, setAutoSave] = useState(false);

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Header title="Settings" subtitle="Preferences & app info" />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>Preferences</Text>
        <View style={[styles.card, { backgroundColor: colors.bgCard }]}>
          <SettingRow icon="notifications-outline" label="Notifications" value={notifications} onChange={setNotifications} />
          <SettingRow icon="navigate-outline" label="High accuracy location" value={highAccuracy} onChange={setHighAccuracy} />
          <SettingRow icon="save-outline" label="Auto-save drafts" value={autoSave} onChange={setAutoSave} last />
        </View>

        <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>App Data</Text>
        <View style={[styles.card, { backgroundColor: colors.bgCard }]}>
          <InfoRow label="Total Surveys" value={String(surveys.length)} />
          <InfoRow label="Clipboard entries" value={String(clipboardHistory.length)} />
          <InfoRow label="App Version" value="1.0.0" />
        </View>

        <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>About</Text>
        <View style={[styles.card, { backgroundColor: colors.bgCard }]}>
          <Text style={[styles.aboutText, { color: colors.textMuted }]}>
            Smart Field Survey & Inspection App — built with Expo Router, Bottom Tabs and Drawer navigation. Covers camera capture, live location tagging, device contacts, and clipboard utilities for fast on-site inspections.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: SPACING.lg, paddingBottom: SPACING.xl },
  sectionTitle: { fontSize: 14, fontWeight: "700", marginTop: 16, marginBottom: 10, textTransform: "uppercase", letterSpacing: 0.4 },
  card: { borderRadius: RADIUS.md, paddingHorizontal: 16, ...SHADOW_SM },
  settingRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 14 },
  settingLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  settingLabel: { fontSize: 14, fontWeight: "500" },
  infoRow: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 12, borderBottomWidth: 1 },
  infoLabel: { fontSize: 13 },
  infoValue: { fontSize: 13, fontWeight: "700" },
  aboutText: { fontSize: 13, lineHeight: 20, paddingVertical: 16 },
});
