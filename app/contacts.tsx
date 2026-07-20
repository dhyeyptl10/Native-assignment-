import React, { useState, useCallback, useMemo, FC } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  Pressable,
  ActivityIndicator,
  RefreshControl,
  Alert,
} from "react-native";
import * as Contacts from "expo-contacts";
import * as Clipboard from "expo-clipboard";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import Header from "../components/Header";
import ContactAvatar from "../components/ContactAvatar";
import EmptyState from "../components/EmptyState";
import { useSurvey } from "../context/SurveyContext";
import { COLORS, SPACING, RADIUS, SHADOW_SM } from "../constants/theme";

type PermissionStatus = "checking" | "denied" | "granted";

interface Contact {
  id: string;
  name: string;
  number: string | null;
}

const ContactsScreen: FC = () => {
  const router = useRouter();
  const { updateDraft, pushClipboardHistory } = useSurvey();
  const [status, setStatus] = useState<PermissionStatus>("checking");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [query, setQuery] = useState("");

  const loadContacts = useCallback(async () => {
    const { status: permStatus } = await Contacts.requestPermissionsAsync();
    if (permStatus !== "granted") {
      setStatus("denied");
      setLoading(false);
      setRefreshing(false);
      return;
    }
    setStatus("granted");
    try {
      const { data } = await Contacts.getContactsAsync({
        fields: [Contacts.Fields.PhoneNumbers],
        sort: Contacts.SortTypes.FirstName,
      });
      const cleaned: Contact[] = data
        .filter((c) => c.name)
        .map((c) => ({
          id: c.id || "",
          name: c.name || "",
          number:
            c.phoneNumbers && c.phoneNumbers.length > 0
              ? c.phoneNumbers[0].number
              : null,
        }));
      setContacts(cleaned);
    } catch (e) {
      Alert.alert("Error", "Could not load contacts.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  React.useEffect(() => {
    loadContacts();
  }, [loadContacts]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    loadContacts();
  }, [loadContacts]);

  const filtered = useMemo(() => {
    if (!query.trim()) return contacts;
    return contacts.filter((c) =>
      c.name.toLowerCase().includes(query.toLowerCase())
    );
  }, [contacts, query]);

  async function handleCopyNumber(number: string | null): Promise<void> {
    if (!number) return;
    await Clipboard.setStringAsync(number);
    pushClipboardHistory(number);
    Alert.alert("Copied!", "Contact number copied to clipboard.");
  }

  function handleSelect(contact: Contact): void {
    updateDraft({
      contact: { name: contact.name, number: contact.number || "No Number" },
    });
    router.back();
  }

  if (status === "denied") {
    return (
      <View style={{ flex: 1, backgroundColor: COLORS.bgLight }}>
        <Header title="Contacts" subtitle="Module 5 · Link a client" />
        <View style={styles.centerBox}>
          <Ionicons name="people-outline" size={54} color={COLORS.danger} />
          <Text style={styles.permTitle}>Contacts access denied</Text>
          <Text style={styles.permSubtitle}>
            Enable contacts permission to link a client contact to your survey.
          </Text>
          <Pressable style={styles.retryBtn} onPress={loadContacts}>
            <Text style={styles.retryBtnText}>Try Again</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bgLight }}>
      <Header title="Contacts" subtitle="Module 5 · Link a client" />
      <View style={styles.searchWrap}>
        <Ionicons name="search" size={18} color={COLORS.textLight} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search contacts"
          placeholderTextColor={COLORS.textLight}
          value={query}
          onChangeText={setQuery}
        />
      </View>
      <View style={styles.counterRow}>
        <Text style={styles.counterText}>
          {filtered.length} contact{filtered.length !== 1 ? "s" : ""}
        </Text>
      </View>

      {loading ? (
        <View style={styles.centerBox}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={[COLORS.primary]}
            />
          }
          renderItem={({ item }) => (
            <Pressable
              style={styles.contactRow}
              onPress={() => handleSelect(item)}
            >
              <ContactAvatar name={item.name} />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.contactName}>{item.name}</Text>
                <Text
                  style={[
                    styles.contactNumber,
                    !item.number && styles.noNumber,
                  ]}
                >
                  {item.number || "No Number"}
                </Text>
              </View>
              {item.number && (
                <Pressable
                  onPress={(e) => {
                    e.stopPropagation?.();
                    handleCopyNumber(item.number);
                  }}
                  hitSlop={10}
                  style={styles.copyIconBtn}
                >
                  <Ionicons
                    name="copy-outline"
                    size={18}
                    color={COLORS.primary}
                  />
                </Pressable>
              )}
            </Pressable>
          )}
          ListEmptyComponent={
            <EmptyState
              icon="people-outline"
              title="No contacts found"
              subtitle="Try a different search."
            />
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  searchWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: COLORS.surface,
    marginHorizontal: SPACING.lg,
    marginTop: -22,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  searchInput: { flex: 1, fontSize: 14, color: COLORS.text },
  counterRow: { paddingHorizontal: SPACING.lg, marginTop: 12, marginBottom: 4 },
  counterText: { fontSize: 12, color: COLORS.textMuted, fontWeight: "600" },
  listContent: { padding: SPACING.lg, paddingTop: 8 },
  centerBox: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  permTitle: { fontSize: 17, fontWeight: "700", color: COLORS.text, marginTop: 12 },
  permSubtitle: {
    fontSize: 13,
    color: COLORS.textMuted,
    textAlign: "center",
    lineHeight: 19,
    paddingHorizontal: 16,
  },
  retryBtn: {
    marginTop: 16,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: RADIUS.sm,
  },
  retryBtnText: { color: "#fff", fontWeight: "700" },
  contactRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: 12,
    marginBottom: 10,
    ...SHADOW_SM,
  },
  contactName: { fontSize: 15, fontWeight: "700", color: COLORS.text },
  contactNumber: { fontSize: 13, color: COLORS.textMuted, marginTop: 2 },
  noNumber: { color: COLORS.textLight, fontStyle: "italic" },
  copyIconBtn: {
    width: 36,
    height: 36,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },
});

export default ContactsScreen;
