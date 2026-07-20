import React, { useState, FC } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  TextInput,
  Alert,
} from "react-native";
import * as Clipboard from "expo-clipboard";
import { Ionicons } from "@expo/vector-icons";
import Header from "../components/Header";
import EmptyState from "../components/EmptyState";
import { useSurvey, ClipboardEntry } from "../context/SurveyContext";
import { COLORS, SPACING, RADIUS, SHADOW_SM } from "../constants/theme";

interface ClipRowProps {
  icon: string;
  label: string;
  value: string | null;
  onCopy: () => void;
}

const ClipRow: FC<ClipRowProps> = ({ icon, label, value, onCopy }) => {
  return (
    <View style={styles.clipRow}>
      <View style={styles.clipIconWrap}>
        <Ionicons name={icon as any} size={18} color={COLORS.primary} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.clipLabel}>{label}</Text>
        <Text style={styles.clipValue} numberOfLines={1}>
          {value || "Not set"}
        </Text>
      </View>
      <Pressable style={styles.copyBtn} onPress={onCopy}>
        <Ionicons name="copy-outline" size={16} color="#fff" />
      </Pressable>
    </View>
  );
};

const ClipboardScreen: FC = () => {
  const { draft, updateDraft, clipboardHistory, pushClipboardHistory, clearClipboardHistory } = useSurvey();
  const [pasted, setPasted] = useState("");

  async function copy(value: string | null | undefined, label: string): Promise<void> {
    if (!value) {
      Alert.alert("Nothing to copy", `${label} is not available yet.`);
      return;
    }
    await Clipboard.setStringAsync(String(value));
    pushClipboardHistory(String(value));
    Alert.alert("Copied!", `${label} copied to clipboard.`);
  }

  async function handlePasteNotes(): Promise<void> {
    const text = await Clipboard.getStringAsync();
    if (!text) {
      Alert.alert("Clipboard empty", "There is nothing to paste.");
      return;
    }
    setPasted(text);
    updateDraft({ notes: (draft.notes ? draft.notes + " " : "") + text });
  }

  function handleClear(): void {
    Alert.alert("Clear clipboard data", "This will clear the in-app clipboard history. Continue?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Clear",
        style: "destructive",
        onPress: async () => {
          await Clipboard.setStringAsync("");
          clearClipboardHistory();
          setPasted("");
        },
      },
    ]);
  }

  const locationText = draft.location
    ? `${draft.location.latitude.toFixed(6)}, ${draft.location.longitude.toFixed(6)}`
    : null;

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bgLight }}>
      <Header title="Clipboard" subtitle="Module 6 · Quick copy & paste" />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>Quick Copy</Text>

        <ClipRow
          icon="pricetag-outline"
          label="Survey ID"
          value={draft.id || null}
          onCopy={() => copy(draft.id, "Survey ID")}
        />
        <ClipRow
          icon="call-outline"
          label="Contact Number"
          value={draft.contact ? draft.contact.number : null}
          onCopy={() => copy(draft.contact?.number, "Contact number")}
        />
        <ClipRow
          icon="location-outline"
          label="Current Location"
          value={locationText}
          onCopy={() => copy(locationText, "Location")}
        />

        <Text style={styles.sectionTitle}>Paste Notes</Text>
        <View style={styles.notesCard}>
          <TextInput
            style={styles.notesInput}
            placeholder="Survey notes will appear here…"
            placeholderTextColor={COLORS.textLight}
            value={draft.notes}
            onChangeText={(t) => updateDraft({ notes: t })}
            multiline
          />
          <Pressable style={styles.pasteBtn} onPress={handlePasteNotes}>
            <Ionicons name="clipboard-outline" size={16} color={COLORS.primary} />
            <Text style={styles.pasteBtnText}>Paste from clipboard</Text>
          </Pressable>
        </View>

        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Recent Clipboard Activity</Text>
          {clipboardHistory.length > 0 && (
            <Pressable onPress={handleClear}>
              <Text style={styles.clearText}>Clear</Text>
            </Pressable>
          )}
        </View>

        {clipboardHistory.length === 0 ? (
          <EmptyState
            icon="clipboard-outline"
            title="No clipboard activity"
            subtitle="Copied items will show up here."
          />
        ) : (
          clipboardHistory.map((entry, idx) => (
            <View key={idx} style={styles.historyRow}>
              <Ionicons name="copy-outline" size={14} color={COLORS.textLight} />
              <Text style={styles.historyText} numberOfLines={1}>
                {entry.text}
              </Text>
              <Text style={styles.historyTime}>
                {new Date(entry.time).toLocaleTimeString()}
              </Text>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  content: { padding: SPACING.lg, paddingBottom: SPACING.xl },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: COLORS.text,
    marginTop: 16,
    marginBottom: 10,
  },
  sectionHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  clearText: { color: COLORS.danger, fontSize: 13, fontWeight: "600" },
  clipRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: 12,
    marginBottom: 10,
    ...SHADOW_SM,
  },
  clipIconWrap: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.primarySoft,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  clipLabel: { fontSize: 12, color: COLORS.textMuted, marginBottom: 2 },
  clipValue: { fontSize: 14, fontWeight: "600", color: COLORS.text },
  copyBtn: {
    width: 36,
    height: 36,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
  },
  notesCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: 14,
    ...SHADOW_SM,
  },
  notesInput: {
    minHeight: 90,
    fontSize: 14,
    color: COLORS.text,
    textAlignVertical: "top",
  },
  pasteBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 10,
    alignSelf: "flex-start",
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: RADIUS.full,
  },
  pasteBtnText: { color: COLORS.primary, fontWeight: "600", fontSize: 12 },
  historyRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.sm,
    padding: 10,
    marginBottom: 8,
  },
  historyText: { flex: 1, fontSize: 13, color: COLORS.text },
  historyTime: { fontSize: 11, color: COLORS.textLight },
});

export default ClipboardScreen;
