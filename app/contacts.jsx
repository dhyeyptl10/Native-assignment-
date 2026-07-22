import React, { useState, useCallback, useMemo, useEffect } from "react";
import { View, Text, StyleSheet, FlatList, TextInput, Pressable, ActivityIndicator, RefreshControl, Alert } from "react-native";
import * as Contacts from "expo-contacts";
import * as Clipboard from "expo-clipboard";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import Header from "../components/Header";
import ContactAvatar from "../components/ContactAvatar";
import EmptyState from "../components/EmptyState";
import { useSurvey } from "../context/SurveyContext";
import { useTheme } from "../context/ThemeContext";
import { SPACING, RADIUS, SHADOW_SM } from "../constants/theme";

export default function ContactsScreen() {
  const router = useRouter();
  const { updateDraft, pushClipboardHistory } = useSurvey();
  const { colors } = useTheme();
  const [status, setStatus] = useState("checking");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [contacts, setContacts] = useState([]);
  const [query, setQuery] = useState("");

  const loadContacts = useCallback(async () => {
    const { status: permStatus } = await Contacts.requestPermissionsAsync();
    if (permStatus !== "granted") { setStatus("denied"); setLoading(false); setRefreshing(false); return; }
    setStatus("granted");
    try {
      const { data } = await Contacts.getContactsAsync({ fields: [Contacts.Fields.PhoneNumbers], sort: Contacts.SortTypes.FirstName });
      const cleaned = data.filter((c) => c.name).map((c) => ({ id: c.id || "", name: c.name || "", number: c.phoneNumbers?.length > 0 ? c.phoneNumbers[0].number : null }));
      setContacts(cleaned);
    } catch (e) { Alert.alert("Error", "Could not load contacts."); }
    finally { setLoading(false); setRefreshing(false); }
  }, []);

  useEffect(() => { loadContacts(); }, [loadContacts]);
  const onRefresh = useCallback(() => { setRefreshing(true); loadContacts(); }, [loadContacts]);
  const filtered = useMemo(() => !query.trim() ? contacts : contacts.filter((c) => c.name.toLowerCase().includes(query.toLowerCase())), [contacts, query]);

  async function handleCopyNumber(number) {
    if (!number) return;
    await Clipboard.setStringAsync(number);
    pushClipboardHistory(number);
    Alert.alert("Copied!", "Contact number copied to clipboard.");
  }

  function handleSelect(contact) {
    updateDraft({ contact: { name: contact.name, number: contact.number || "No Number" } });
    router.back();
  }

  if (status === "denied") {
    return (
      <View style={{ flex: 1, backgroundColor: colors.bg }}>
        <Header title="Contacts" subtitle="Link a client" />
        <View style={styles.centerBox}>
          <Ionicons name="people-outline" size={54} color="#EF4444" />
          <Text style={[styles.permTitle, { color: colors.text }]}>Contacts access denied</Text>
          <Text style={[styles.permSubtitle, { color: colors.textMuted }]}>Enable contacts permission to link a client contact to your survey.</Text>
          <Pressable style={[styles.retryBtn, { backgroundColor: colors.primary }]} onPress={loadContacts}><Text style={styles.retryBtnText}>Try Again</Text></Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Header title="Contacts" subtitle="Link a client" />
      <View style={[styles.searchWrap, { backgroundColor: colors.bgCard, borderColor: colors.border }]}>
        <Ionicons name="search" size={18} color={colors.textLight} />
        <TextInput style={[styles.searchInput, { color: colors.text }]} placeholder="Search contacts" placeholderTextColor={colors.textLight} value={query} onChangeText={setQuery} />
      </View>
      <View style={styles.counterRow}><Text style={[styles.counterText, { color: colors.textMuted }]}>{filtered.length} contact{filtered.length !== 1 ? "s" : ""}</Text></View>
      {loading
        ? <View style={styles.centerBox}><ActivityIndicator size="large" color={colors.primary} /></View>
        : <FlatList data={filtered} keyExtractor={(item) => item.id} contentContainerStyle={styles.listContent}
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[colors.primary]} />}
            renderItem={({ item }) => (
              <Pressable style={[styles.contactRow, { backgroundColor: colors.bgCard }]} onPress={() => handleSelect(item)}>
                <ContactAvatar name={item.name} />
                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Text style={[styles.contactName, { color: colors.text }]}>{item.name}</Text>
                  <Text style={[styles.contactNumber, { color: item.number ? colors.textMuted : colors.textLight }]}>{item.number || "No Number"}</Text>
                </View>
                {item.number && (
                  <Pressable onPress={(e) => { e.stopPropagation?.(); handleCopyNumber(item.number); }} hitSlop={10} style={[styles.copyIconBtn, { backgroundColor: colors.primarySoft }]}>
                    <Ionicons name="copy-outline" size={18} color={colors.primary} />
                  </Pressable>
                )}
              </Pressable>
            )}
            ListEmptyComponent={<EmptyState icon="people-outline" title="No contacts found" subtitle="Try a different search." />}
          />
      }
    </View>
  );
}

const styles = StyleSheet.create({
  searchWrap: { flexDirection: "row", alignItems: "center", gap: 10, marginHorizontal: SPACING.lg, marginTop: -22, paddingHorizontal: 14, paddingVertical: 12, borderRadius: RADIUS.sm, borderWidth: 1 },
  searchInput: { flex: 1, fontSize: 14 },
  counterRow: { paddingHorizontal: SPACING.lg, marginTop: 12, marginBottom: 4 },
  counterText: { fontSize: 12, fontWeight: "600" },
  listContent: { padding: SPACING.lg, paddingTop: 8 },
  centerBox: { flex: 1, alignItems: "center", justifyContent: "center", gap: 8 },
  permTitle: { fontSize: 17, fontWeight: "700", marginTop: 12 },
  permSubtitle: { fontSize: 13, textAlign: "center", lineHeight: 19, paddingHorizontal: 16 },
  retryBtn: { marginTop: 16, paddingHorizontal: 24, paddingVertical: 12, borderRadius: RADIUS.sm },
  retryBtnText: { color: "#fff", fontWeight: "700" },
  contactRow: { flexDirection: "row", alignItems: "center", borderRadius: RADIUS.md, padding: 12, marginBottom: 10, ...SHADOW_SM },
  contactName: { fontSize: 15, fontWeight: "700" },
  contactNumber: { fontSize: 13, marginTop: 2 },
  copyIconBtn: { width: 36, height: 36, borderRadius: RADIUS.sm, alignItems: "center", justifyContent: "center" },
});
