import React, { useMemo, useState, FC } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  Pressable,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Header from "../../components/Header";
import SurveyCard from "../../components/SurveyCard";
import EmptyState from "../../components/EmptyState";
import { useSurvey, Survey } from "../../context/SurveyContext";
import { COLORS, SPACING, RADIUS } from "../../constants/theme";

const FILTERS = ["All", "High", "Medium", "Low"] as const;
type FilterType = typeof FILTERS[number];

const History: FC = () => {
  const router = useRouter();
  const { surveys, deleteSurvey } = useSurvey();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<FilterType>("All");

  const filtered = useMemo(() => {
    return surveys.filter((s) => {
      const matchesQuery =
        !query.trim() ||
        s.siteName.toLowerCase().includes(query.toLowerCase()) ||
        s.clientName.toLowerCase().includes(query.toLowerCase()) ||
        s.id.toLowerCase().includes(query.toLowerCase());
      const matchesFilter = filter === "All" || s.priority === filter;
      return matchesQuery && matchesFilter;
    });
  }, [surveys, query, filter]);

  function confirmDelete(id: string, name: string): void {
    Alert.alert("Delete survey", `Delete "${name}"? This cannot be undone.`, [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: () => deleteSurvey(id) },
    ]);
  }

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bgLight }}>
      <Header
        title="Survey History"
        subtitle={`${surveys.length} total surveys`}
      />
      <View style={styles.searchWrap}>
        <Ionicons name="search" size={18} color={COLORS.textLight} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search by site, client or ID"
          placeholderTextColor={COLORS.textLight}
          value={query}
          onChangeText={setQuery}
        />
        {query.length > 0 && (
          <Pressable onPress={() => setQuery("")}>
            <Ionicons name="close-circle" size={18} color={COLORS.textLight} />
          </Pressable>
        )}
      </View>

      <View style={styles.filterRow}>
        {FILTERS.map((f) => (
          <Pressable
            key={f}
            onPress={() => setFilter(f)}
            style={[styles.filterChip, filter === f && styles.filterChipActive]}
          >
            <Text
              style={[
                styles.filterChipText,
                filter === f && styles.filterChipTextActive,
              ]}
            >
              {f}
            </Text>
          </Pressable>
        ))}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <SurveyCard
            survey={item}
            onPress={() =>
              router.push({ pathname: "/preview", params: { id: item.id } })
            }
            onDelete={() => confirmDelete(item.id, item.siteName)}
          />
        )}
        ListEmptyComponent={
          <EmptyState
            icon="search-outline"
            title="No surveys found"
            subtitle="Try a different search term or filter."
          />
        }
      />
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
  filterRow: {
    flexDirection: "row",
    gap: 8,
    paddingHorizontal: SPACING.lg,
    marginTop: 14,
    marginBottom: 4,
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  filterChipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  filterChipText: { fontSize: 12, fontWeight: "600", color: COLORS.textMuted },
  filterChipTextActive: { color: "#fff" },
  listContent: { padding: SPACING.lg, paddingTop: 14 },
});

export default History;
