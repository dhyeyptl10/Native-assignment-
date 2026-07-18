import React, { FC } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import Header from "../../components/Header";
import QuickActionCard from "../../components/QuickActionCard";
import SurveyCard from "../../components/SurveyCard";
import EmptyState from "../../components/EmptyState";
import { useSurvey } from "../../context/SurveyContext";
import { COLORS, SPACING, RADIUS, SHADOW_SM } from "../../constants/theme";

const Dashboard: FC = () => {
  const router = useRouter();
  const { student, surveys, todayCount } = useSurvey();
  const recent = surveys.slice(0, 3);

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bgLight }}>
      <Header title="Field Survey" subtitle={`Welcome back, ${student.name.split(" ")[0]}`} />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Student Details */}
        <View style={styles.studentCard}>
          <View style={styles.studentAvatar}>
            <Text style={styles.studentAvatarText}>{student.name.charAt(0)}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.studentName}>{student.name}</Text>
            <Text style={styles.studentMeta}>{student.course}</Text>
            <Text style={styles.studentMeta}>{student.enrollment}</Text>
          </View>
        </View>

        {/* Today's Survey Count */}
        <View style={styles.statsRow}>
          <View style={[styles.statCard, { backgroundColor: COLORS.primary }]}>
            <Text style={styles.statNumber}>{todayCount}</Text>
            <Text style={styles.statLabel}>Surveys Today</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: COLORS.accent }]}>
            <Text style={styles.statNumber}>{surveys.length}</Text>
            <Text style={styles.statLabel}>Total Surveys</Text>
          </View>
        </View>

        {/* Quick Action Cards */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickGrid}>
          <QuickActionCard
            icon="add-circle-outline"
            label="New Survey"
            color={COLORS.primary}
            bg={COLORS.primarySoft}
            onPress={() => router.push("/(tabs)/new-survey")}
          />
          <QuickActionCard
            icon="camera-outline"
            label="Camera"
            color="#0EA5E9"
            bg="#E0F2FE"
            onPress={() => router.push("/camera")}
          />
          <QuickActionCard
            icon="location-outline"
            label="Location"
            color="#F59E0B"
            bg="#FEF3C7"
            onPress={() => router.push("/location")}
          />
          <QuickActionCard
            icon="people-outline"
            label="Contacts"
            color="#DB2777"
            bg="#FCE7F3"
            onPress={() => router.push("/contacts")}
          />
        </View>

        {/* Recent Survey Summary */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Recent Surveys</Text>
          <Text
            style={styles.viewAll}
            onPress={() => router.push("/(tabs)/history")}
          >
            View all
          </Text>
        </View>
        {recent.length === 0 ? (
          <EmptyState
            icon="document-text-outline"
            title="No surveys yet"
            subtitle="Create your first survey to see it here."
          />
        ) : (
          recent.map((s) => (
            <SurveyCard
              key={s.id}
              survey={s}
              onPress={() =>
                router.push({ pathname: "/preview", params: { id: s.id } })
              }
            />
          ))
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  content: { padding: SPACING.lg, paddingBottom: SPACING.xl },
  studentCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: 16,
    marginTop: -28,
    marginBottom: 20,
    ...SHADOW_SM,
  },
  studentAvatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  studentAvatarText: { color: "#fff", fontSize: 20, fontWeight: "700" },
  studentName: { fontSize: 16, fontWeight: "700", color: COLORS.text },
  studentMeta: { fontSize: 12, color: COLORS.textMuted, marginTop: 1 },
  statsRow: { flexDirection: "row", gap: 12, marginBottom: 24 },
  statCard: { flex: 1, borderRadius: RADIUS.md, padding: 16 },
  statNumber: { fontSize: 26, fontWeight: "800", color: "#fff" },
  statLabel: {
    fontSize: 12,
    color: "rgba(255,255,255,0.85)",
    marginTop: 4,
    fontWeight: "600",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: 12,
  },
  sectionHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  viewAll: {
    fontSize: 13,
    color: COLORS.primary,
    fontWeight: "600",
    marginBottom: 12,
  },
  quickGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 8,
  },
});

export default Dashboard;
