import React, { useState, FC } from "react";
import { View, Text, StyleSheet, ScrollView, Switch, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Header from "../components/Header";
import { useSurvey } from "../context/SurveyContext";
import { COLORS, SPACING, RADIUS, SHADOW_SM } from "../constants/theme";

interface SettingRowProps {
  icon: string;
  label: string;
  value: boolean;
  onChange: (value: boolean) => void;
  last?: boolean;
}

interface InfoRowProps {
  label: string;
  value: string;
}

const SettingRow: FC<SettingRowProps> = ({
  icon,
  label,
  value,
  onChange,
  last,
}) => {
  return (
    <View style={[styles.settingRow, !last && styles.settingRowBorder]}>
      <View style={styles.settingLeft}>
        <Ionicons name={icon as any} size={18} color={COLORS.primary} />
        <Text style={styles.settingLabel}>{label}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{ false: COLORS.border, true: COLORS.primary }}
        thumbColor="#fff"
      />
    </View>
  );
};

const InfoRow: FC<InfoRowProps> = ({ label, value }) => {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
};

const Settings: FC = () => {
  const { surveys, clipboardHistory } = useSurvey();
  const [notifications, setNotifications] = useState(true);
  const [highAccuracy, setHighAccuracy] = useState(true);
  const [autoSave, setAutoSave] = useState(false);

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bgLight }}>
      <Header title="Settings" subtitle="Preferences & app info" />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>Preferences</Text>
        <View style={styles.card}>
          <SettingRow
            icon="notifications-outline"
            label="Notifications"
            value={notifications}
            onChange={setNotifications}
          />
          <SettingRow
            icon="navigate-outline"
            label="High accuracy location"
            value={highAccuracy}
            onChange={setHighAccuracy}
          />
          <SettingRow
            icon="save-outline"
            label="Auto-save drafts"
            value={autoSave}
            onChange={setAutoSave}
            last
          />
        </View>

        <Text style={styles.sectionTitle}>App Data</Text>
        <View style={styles.card}>
          <InfoRow label="Total Surveys" value={String(surveys.length)} />
          <InfoRow
            label="Clipboard entries"
            value={String(clipboardHistory.length)}
          />
          <InfoRow label="App Version" value="1.0.0" />
        </View>

        <Text style={styles.sectionTitle}>About</Text>
        <View style={styles.card}>
          <Text style={styles.aboutText}>
            Smart Field Survey & Inspection App — built with Expo Router, Bottom
            Tabs and Drawer navigation. Covers camera capture, live location
            tagging, device contacts, and clipboard utilities for fast on-site
            inspections.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  content: { padding: SPACING.lg, paddingBottom: SPACING.xl },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.textMuted,
    marginTop: 16,
    marginBottom: 10,
    textTransform: "uppercase",
    letterSpacing: 0.4,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    paddingHorizontal: 16,
    ...SHADOW_SM,
  },
  settingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
  },
  settingRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  settingLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  settingLabel: { fontSize: 14, color: COLORS.text, fontWeight: "500" },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  infoLabel: { fontSize: 13, color: COLORS.textMuted },
  infoValue: { fontSize: 13, fontWeight: "700", color: COLORS.text },
  aboutText: {
    fontSize: 13,
    color: COLORS.textMuted,
    lineHeight: 20,
    paddingVertical: 16,
  },
});

export default Settings;
