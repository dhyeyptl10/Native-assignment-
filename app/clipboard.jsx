import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, Pressable, TextInput, Alert } from "react-native";
import * as Clipboard from "expo-clipboard";
import { Ionicons } from "@expo/vector-icons";
import Header from "../components/Header";
import EmptyState from "../components/EmptyState";
import { useSurvey } from "../context/SurveyContext";
import { useTheme } from "../context/ThemeContext";
import { SPACING, RADIUS, SHADOW_SM } from "../constants/theme";

function ClipRow({ icon, label, value, onCopy }) {
  const { colors } = useTheme();
  return (
    <View style={[styles.clipRow, { backgroundColor: colors.bgCard, ...SHADOW_SM }]}>
      <View style={[styles.clipIconWrap, { backgroundColor: colors.primarySoft }]}><Ionicons name={icon} size={18} color={colors.primary} /></View>
      <View style={{ flex: 1 }}>
        <Text style={[styles.clipLabel, { color: colors.textMuted }]}>{label}</Text>
        <Text style={[styles.clipValue, { color: colors.text }]} numberOfLines={1}>{value || "Not set"}</Text>
      </View>
      <Pressable style={[styles.copyBtn, { backgroundColor: colors.primary }]} onPress={onCopy}><Ionicons name="copy-outline" size={16} color="#fff" /></Pressable>
    </View>
  );
}

export default function ClipboardScreen() {
  const { draft, updateDraft, clipboardHistory, pushClipboardHistory, clearClipboardHistory } = useSurvey();
  const { colors } = useTheme();
  const [pasted, setPasted] = useState("");

  const locationText = draft.location ? `${draft.location.latitude.toFixed(6)}, ${draft.location.longitude.toFixed(6)}` : null;

  async function copy(value, label) {
    if (!value) { Alert.alert("Nothing to copy", `${label} is not available yet.`); return; }
    await Clipboard.setStringAsync(String(value));
    pushClipboardHistory(String(value));
    Alert.alert("Copied!", `${label} copied to clipboard.`);
  }

  async function handlePasteNotes() {
    const text = await Clipboard.getStringAsync();
    if (!text) { Alert.alert("Clipboard empty", "There is nothing to paste."); return; }
    setPasted(text);
    updateDraft({ notes: (draft.notes ? draft.notes + " " : "") + text });
  }

  function handleClear() {
    Alert.alert("Clear clipboard data", "This will clear the in-app clipboard history. Continue?", [
      { text: "Cancel", style: "cancel" },
      { text: "Clear", style: "destructive", onPress: async () => { await Clipboard.setStringAsync(""); clearClipboardHistory(); setPasted(""); } },
    ]);
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Header title="Clipboard" subtitle="Quick copy & paste" />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Quick Copy</Text>
        <ClipRow icon="pricetag-outline" label="Survey ID" value={draft.id || null} onCopy={() => copy(draft.id, "Survey ID")} />
        <ClipRow icon="call-outline" label="Contact Number" value={draft.contact ? draft.contact.number : null} onCopy={() => copy(draft.contact?.number, "Contact number")} />
        <ClipRow icon="location-outline" label="Current Location" value={locationText} onCopy={() => copy(locationText, "Location")} />

        <Text style={[styles.sectionTitle, { color: colors.text }]}>Paste Notes</Text>
        <View style={[styles.notesCard, { backgroundColor: colors.bgCard }]}>
          <TextInput style={[styles.notesInput, { color: colors.text }]} placeholder="Survey notes will appear here…" placeholderTextColor={colors.textLight} value={draft.notes} onChangeText={(t) => updateDraft({ notes: t })} multiline />
          <Pressable style={[styles.pasteBtn, { backgroundColor: colors.primarySoft }]} onPress={handlePasteNotes}>
            <Ionicons name="clipboard-outline" size={16} color={colors.primary} />
            <Text style={[styles.pasteBtnText, { color: colors.primary }]}>Paste from clipboard</Text>
          </Pressable>
        </View>

        <View style={styles.sectionHeaderRow}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Recent Activity</Text>
          {clipboardHistory.length > 0 && <Pressable onPress={handleClear}><Text style={styles.clearText}>Clear</Text></Pressable>}
        </View>

        {clipboardHistory.length === 0
          ? <EmptyState icon="clipboard-outline" title="No clipboard activity" subtitle="Copied items will show up here." />
          : clipboardHistory.map((entry, idx) => (
            <View key={idx} style={[styles.historyRow, { backgroundColor: colors.bgCard }]}>
              <Ionicons name="copy-outline" size={14} color={colors.textLight} />
              <Text style={[styles.historyText, { color: colors.text }]} numberOfLines={1}>{entry.text}</Text>
              <Text style={[styles.historyTime, { color: colors.textLight }]}>{new Date(entry.time).toLocaleTimeString()}</Text>
            </View>
          ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: SPACING.lg, paddingBottom: SPACING.xl },
  sectionTitle: { fontSize: 15, fontWeight: "700", marginTop: 16, marginBottom: 10 },
  sectionHeaderRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  clearText: { color: "#EF4444", fontSize: 13, fontWeight: "600" },
  clipRow: { flexDirection: "row", alignItems: "center", borderRadius: RADIUS.md, padding: 12, marginBottom: 10 },
  clipIconWrap: { width: 40, height: 40, borderRadius: RADIUS.sm, alignItems: "center", justifyContent: "center", marginRight: 12 },
  clipLabel: { fontSize: 12, marginBottom: 2 },
  clipValue: { fontSize: 14, fontWeight: "600" },
  copyBtn: { width: 36, height: 36, borderRadius: RADIUS.sm, alignItems: "center", justifyContent: "center", marginLeft: 8 },
  notesCard: { borderRadius: RADIUS.md, padding: 14, ...SHADOW_SM },
  notesInput: { minHeight: 90, fontSize: 14, textAlignVertical: "top" },
  pasteBtn: { flexDirection: "row", alignItems: "center", gap: 6, marginTop: 10, alignSelf: "flex-start", paddingHorizontal: 14, paddingVertical: 9, borderRadius: RADIUS.full },
  pasteBtnText: { fontWeight: "600", fontSize: 12 },
  historyRow: { flexDirection: "row", alignItems: "center", gap: 8, borderRadius: RADIUS.sm, padding: 10, marginBottom: 8 },
  historyText: { flex: 1, fontSize: 13 },
  historyTime: { fontSize: 11 },
});
