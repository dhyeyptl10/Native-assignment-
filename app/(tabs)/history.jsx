import React, { useMemo, useState } from "react";
import { View, Text, StyleSheet, FlatList, TextInput, Pressable, Alert } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Header from "../../components/Header";
import SurveyCard from "../../components/SurveyCard";
import EmptyState from "../../components/EmptyState";
import { useSurvey } from "../../context/SurveyContext";
import { useTheme } from "../../context/ThemeContext";
import { SPACING, RADIUS } from "../../constants/theme";

const FILTERS = ["All", "High", "Medium", "Low"];

export default function History() {
  const router = useRouter();
  const { surveys, deleteSurvey } = useSurvey();
  const { colors } = useTheme();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");

  const filtered = useMemo(() => surveys.filter((s) => {
    const matchesQuery = !query.trim() || s.siteName.toLowerCase().includes(query.toLowerCase()) || s.clientName.toLowerCase().includes(query.toLowerCase()) || s.id.toLowerCase().includes(query.toLowerCase());
    const matchesFilter = filter === "All" || s.priority === filter;
    return matchesQuery && matchesFilter;
  }), [surveys, query, filter]);

  function confirmDelete(id, name) {
    Alert.alert("Delete survey", `Delete "${name}"? This cannot be undone.`, [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: () => deleteSurvey(id) },
    ]);
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Header title="Survey History" subtitle={`${surveys.length} total surveys`} />
      <View style={[styles.searchWrap, { backgroundColor: colors.bgCard, borderColor: colors.border }]}>
        <Ionicons name="search" size={18} color={colors.textLight} />
        <TextInput style={[styles.searchInput, { color: colors.text }]} placeholder="Search by site, client or ID" placeholderTextColor={colors.textLight} value={query} onChangeText={setQuery} />
        {query.length > 0 && <Pressable onPress={() => setQuery("")}><Ionicons name="close-circle" size={18} color={colors.textLight} /></Pressable>}
      </View>
      <View style={styles.filterRow}>
        {FILTERS.map((f) => (
          <Pressable key={f} onPress={() => setFilter(f)} style={[styles.filterChip, { backgroundColor: colors.bgCard, borderColor: colors.border }, filter === f && { backgroundColor: colors.primary, borderColor: colors.primary }]}>
            <Text style={[styles.filterChipText, { color: colors.textMuted }, filter === f && { color: "#fff" }]}>{f}</Text>
          </Pressable>
        ))}
      </View>
      <FlatList data={filtered} keyExtractor={(item) => item.id} contentContainerStyle={styles.listContent} showsVerticalScrollIndicator={false}
        renderItem={({ item }) => <SurveyCard survey={item} onPress={() => router.push({ pathname: "/preview", params: { id: item.id } })} onDelete={() => confirmDelete(item.id, item.siteName)} />}
        ListEmptyComponent={<EmptyState icon="search-outline" title="No surveys found" subtitle="Try a different search term or filter." />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  searchWrap: { flexDirection: "row", alignItems: "center", gap: 10, marginHorizontal: SPACING.lg, marginTop: 8, paddingHorizontal: 14, paddingVertical: 12, borderRadius: RADIUS.sm, borderWidth: 1 },
  searchInput: { flex: 1, fontSize: 14 },
  filterRow: { flexDirection: "row", gap: 8, paddingHorizontal: SPACING.lg, marginTop: 12, marginBottom: 4 },
  filterChip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: RADIUS.full, borderWidth: 1 },
  filterChipText: { fontSize: 12, fontWeight: "600" },
  listContent: { padding: SPACING.lg, paddingTop: 12, paddingBottom: 110 },
});
