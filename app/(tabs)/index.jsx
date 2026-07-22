import React from "react";
import { View, Text, StyleSheet, ScrollView, Pressable, Dimensions } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import Header from "../../components/Header";
import { useSurvey } from "../../context/SurveyContext";
import { useTheme } from "../../context/ThemeContext";
import { SPACING, RADIUS, SHADOW_SM } from "../../constants/theme";

const { width } = Dimensions.get("window");
const GRID_CARD_W = (width - SPACING.lg * 2 - 12) / 2;
const ACTION_CARD_W = (width - SPACING.lg * 2 - 24) / 4;

function StatCard({ label, value, sub, icon, iconBg, iconColor, barColor, barHeights }) {
  const { colors } = useTheme();
  return (
    <View style={[styles.statCard, { width: GRID_CARD_W, backgroundColor: colors.bgCard, borderColor: colors.border }]}>
      <View style={styles.statHeaderRow}>
        <View style={[styles.statIconBox, { backgroundColor: iconBg }]}>
          <Ionicons name={icon} size={18} color={iconColor} />
        </View>
        <Text style={[styles.statLabel, { color: colors.textMuted }]} numberOfLines={1}>{label}</Text>
      </View>

      <Text style={[styles.statValue, { color: colors.text }]}>{value}</Text>

      <View style={styles.statFooterRow}>
        <Text style={[styles.statSub, { color: colors.textMuted }]} numberOfLines={1}>{sub}</Text>
        <View style={styles.sparkline}>
          {(barHeights || [18, 30, 22, 45, 35, 58]).map((h, i) => (
            <View
              key={i}
              style={[
                styles.sparkBar,
                { height: Math.min(h * 0.32, 20), backgroundColor: barColor, opacity: 0.35 + i * 0.12 }
              ]}
            />
          ))}
        </View>
      </View>
    </View>
  );
}

function QuickActionItem({ icon, label, sub, onPress }) {
  const { colors } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.quickActionItem,
        { width: ACTION_CARD_W, backgroundColor: colors.bgCard, borderColor: colors.border },
        pressed && { transform: [{ scale: 0.95 }] },
      ]}
    >
      <LinearGradient colors={["#D4960B", "#C58A00"]} style={styles.actionIconCircle}>
        <Ionicons name={icon} size={20} color="#FFFFFF" />
      </LinearGradient>
      <Text style={[styles.quickActionTitle, { color: colors.text }]} numberOfLines={1}>{label}</Text>
      <Text style={[styles.quickActionSub, { color: colors.textMuted }]} numberOfLines={2}>{sub}</Text>
    </Pressable>
  );
}

function SurveyRow({ icon, iconBg, title, org, status, date, time, onPress }) {
  const { colors } = useTheme();
  return (
    <Pressable onPress={onPress} style={[styles.surveyRow, { borderBottomColor: colors.border }]}>
      <View style={[styles.surveyIconBox, { backgroundColor: iconBg }]}>
        <Ionicons name={icon} size={18} color="#FFFFFF" />
      </View>
      <View style={styles.surveyInfo}>
        <Text style={[styles.surveyTitle, { color: colors.text }]} numberOfLines={1}>{title}</Text>
        <Text style={[styles.surveyOrg, { color: colors.textMuted }]}>{org}</Text>
      </View>
      <View style={styles.surveyRight}>
        <View style={styles.inProgressBadge}>
          <Text style={styles.inProgressText}>{status}</Text>
        </View>
        <Text style={[styles.surveyTime, { color: colors.textMuted }]}>{date} • {time}</Text>
      </View>
      <Ionicons name="chevron-forward" size={16} color={colors.textLight} style={{ marginLeft: 4 }} />
    </Pressable>
  );
}

export default function Dashboard() {
  const router = useRouter();
  const { surveys, todayCount } = useSurvey();
  const { colors } = useTheme();

  const heroSurvey = surveys[0] || {
    id: "SVY-1001",
    siteName: "Riverside Warehouse",
    clientName: "Orbit Logistics",
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.bg }]}>
      <Header />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

        {/* 1. Hero Card - Current Survey */}
        <View style={[styles.heroCard, { backgroundColor: colors.bgCard, borderColor: colors.border }]}>
          <View style={styles.heroTopRow}>
            <View style={styles.statusLabelWrap}>
              <View style={styles.goldDot} />
              <Text style={[styles.heroStatusText, { color: colors.textMuted }]}>Current Survey</Text>
            </View>
            <View style={styles.inProgressBadge}>
              <Text style={styles.inProgressText}>In Progress</Text>
            </View>
          </View>

          <Text style={[styles.heroTitle, { color: colors.text }]}>{heroSurvey.siteName || "Riverside Warehouse"}</Text>
          <Text style={[styles.heroOrg, { color: colors.textMuted }]}>{heroSurvey.clientName || "Orbit Logistics"}</Text>

          <View style={styles.metaGrid}>
            <View style={styles.metaItem}>
              <Text style={[styles.metaKey, { color: colors.textMuted }]}>Started at</Text>
              <Text style={[styles.metaVal, { color: colors.text }]}>09:30 AM</Text>
            </View>
            <View style={styles.metaItem}>
              <Text style={[styles.metaKey, { color: colors.textMuted }]}>Expected</Text>
              <Text style={[styles.metaVal, { color: colors.text }]}>45 min</Text>
            </View>
            <View style={styles.metaItem}>
              <Text style={[styles.metaKey, { color: colors.textMuted }]}>ID</Text>
              <Text style={[styles.metaVal, { color: colors.text }]}>{heroSurvey.id || "SVY-1001"}</Text>
            </View>
          </View>

          <View style={styles.progressHeader}>
            <Text style={[styles.progressLabel, { color: colors.textMuted }]}>Progress</Text>
            <Text style={[styles.progressPct, { color: colors.text }]}>70%</Text>
          </View>
          <View style={[styles.progressTrack, { backgroundColor: "#F2ECE2" }]}>
            <LinearGradient colors={["#D4960B", "#C58A00"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={[styles.progressFill, { width: "70%" }]} />
          </View>

          <Pressable
            onPress={() => router.push({ pathname: "/preview", params: { id: heroSurvey.id } })}
            style={({ pressed }) => [styles.continueBtnWrapper, pressed && { opacity: 0.9, transform: [{ scale: 0.99 }] }]}
          >
            <LinearGradient colors={["#D4960B", "#C58A00"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.continueBtn}>
              <Text style={styles.continueBtnText}>Continue Survey</Text>
              <View style={styles.whiteIconCircle}>
                <Ionicons name="arrow-forward" size={16} color="#C58A00" />
              </View>
            </LinearGradient>
          </Pressable>
        </View>

        {/* 2. 2x2 Stat Cards Grid */}
        <View style={styles.statsGrid}>
          <StatCard
            label="Today's Surveys"
            value={String(todayCount || 12)}
            sub="+3 from yesterday"
            icon="clipboard-outline"
            iconBg="#FEF6E6"
            iconColor="#C58A00"
            barColor="#F59E0B"
            barHeights={[30, 50, 35, 60, 45, 70]}
          />
          <StatCard
            label="Completed"
            value="1"
            sub="66.7%"
            icon="checkmark-circle"
            iconBg="#E6F9F3"
            iconColor="#10B981"
            barColor="#10B981"
            barHeights={[20, 35, 40, 55, 65, 80]}
          />
          <StatCard
            label="Remaining"
            value="1"
            sub="33.3%"
            icon="time-outline"
            iconBg="#EBF8FF"
            iconColor="#0EA5E9"
            barColor="#0EA5E9"
            barHeights={[40, 60, 30, 75, 45, 60]}
          />
          <StatCard
            label="Accuracy"
            value="98%"
            sub="Excellent"
            icon="star-outline"
            iconBg="#FFF7ED"
            iconColor="#F97316"
            barColor="#F97316"
            barHeights={[50, 45, 65, 80, 75, 95]}
          />
        </View>

        {/* 3. Quick Actions */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Quick Actions</Text>
          <Pressable onPress={() => router.push("/(tabs)/new-survey")}>
            <View style={styles.linkRow}>
              <Text style={styles.sectionLink}>View All</Text>
              <Ionicons name="chevron-forward" size={14} color="#C58A00" />
            </View>
          </Pressable>
        </View>
        <View style={styles.actionsRow}>
          <QuickActionItem icon="add" label="New Survey" sub="Start a new survey" onPress={() => router.push("/(tabs)/new-survey")} />
          <QuickActionItem icon="camera-outline" label="Capture Photo" sub="Take survey photos" onPress={() => router.push("/camera")} />
          <QuickActionItem icon="location-outline" label="Current Location" sub="Get your GPS location" onPress={() => router.push("/location")} />
          <QuickActionItem icon="people-outline" label="Contacts" sub="View team contacts" onPress={() => router.push("/contacts")} />
        </View>

        {/* 4. Recent Surveys */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Recent Surveys</Text>
          <Pressable onPress={() => router.push("/(tabs)/history")}>
            <View style={styles.linkRow}>
              <Text style={styles.sectionLink}>View All</Text>
              <Ionicons name="chevron-forward" size={14} color="#C58A00" />
            </View>
          </Pressable>
        </View>

        <View style={[styles.surveyListCard, { backgroundColor: colors.bgCard, borderColor: colors.border }]}>
          <SurveyRow
            icon="business-outline"
            iconBg="#C58A00"
            title="Riverside Warehouse"
            org="Orbit Logistics"
            status="In Progress"
            date="21 Jul 2026"
            time="09:30 AM"
            onPress={() => router.push({ pathname: "/preview", params: { id: "SVY-1001" } })}
          />
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { paddingHorizontal: SPACING.lg, paddingBottom: 110 },

  // Hero Card
  heroCard: {
    borderRadius: RADIUS.xl,
    padding: 20,
    marginBottom: 18,
    borderWidth: 1,
    ...SHADOW_SM,
  },
  heroTopRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  statusLabelWrap: { flexDirection: "row", alignItems: "center", gap: 6 },
  goldDot: { width: 9, height: 9, borderRadius: 4.5, backgroundColor: "#C58A00" },
  heroStatusText: { fontSize: 13, fontWeight: "600" },
  inProgressBadge: { backgroundColor: "#FFF6E5", paddingVertical: 4, paddingHorizontal: 12, borderRadius: RADIUS.full },
  inProgressText: { color: "#C58A00", fontSize: 12, fontWeight: "700" },
  heroTitle: { fontSize: 24, fontWeight: "800", letterSpacing: -0.4, marginBottom: 2 },
  heroOrg: { fontSize: 14, fontWeight: "500", marginBottom: 18 },
  metaGrid: { flexDirection: "row", justifyContent: "space-between", marginBottom: 18 },
  metaItem: { gap: 2 },
  metaKey: { fontSize: 12, fontWeight: "500" },
  metaVal: { fontSize: 14, fontWeight: "700" },
  progressHeader: { flexDirection: "row", justifyContent: "space-between", marginBottom: 6 },
  progressLabel: { fontSize: 13, fontWeight: "600" },
  progressPct: { fontSize: 13, fontWeight: "700" },
  progressTrack: { height: 8, borderRadius: RADIUS.full, overflow: "hidden", marginBottom: 18 },
  progressFill: { height: "100%", borderRadius: RADIUS.full },
  continueBtnWrapper: { borderRadius: RADIUS.full, overflow: "hidden" },
  continueBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    paddingHorizontal: 20,
    gap: 12,
  },
  continueBtnText: { color: "#FFFFFF", fontSize: 16, fontWeight: "700" },
  whiteIconCircle: { width: 30, height: 30, borderRadius: 15, backgroundColor: "#FFFFFF", alignItems: "center", justifyContent: "center" },

  // Stats Grid 2x2
  statsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 12, marginBottom: 22 },
  statCard: { borderRadius: RADIUS.lg, padding: 14, borderWidth: 1, overflow: "hidden", ...SHADOW_SM },
  statHeaderRow: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 8 },
  statIconBox: { width: 34, height: 34, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  statLabel: { fontSize: 12, fontWeight: "600", flex: 1 },
  statValue: { fontSize: 26, fontWeight: "800", letterSpacing: -0.5, marginBottom: 6 },
  statFooterRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end", overflow: "hidden" },
  statSub: { fontSize: 11, fontWeight: "600", flex: 1, marginRight: 4 },
  sparkline: { flexDirection: "row", alignItems: "flex-end", gap: 2, height: 20 },
  sparkBar: { width: 3.5, borderRadius: 2 },

  // Section Headers
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  sectionTitle: { fontSize: 18, fontWeight: "800" },
  linkRow: { flexDirection: "row", alignItems: "center", gap: 2 },
  sectionLink: { fontSize: 13, fontWeight: "700", color: "#C58A00" },

  // Quick Actions Row
  actionsRow: { flexDirection: "row", justifyContent: "space-between", gap: 8, marginBottom: 22 },
  quickActionItem: {
    borderRadius: RADIUS.lg,
    paddingVertical: 14,
    paddingHorizontal: 8,
    alignItems: "center",
    borderWidth: 1,
    ...SHADOW_SM,
  },
  actionIconCircle: { width: 46, height: 46, borderRadius: 23, alignItems: "center", justifyContent: "center", marginBottom: 8 },
  quickActionTitle: { fontSize: 12, fontWeight: "700", textAlign: "center", marginBottom: 2 },
  quickActionSub: { fontSize: 10, fontWeight: "500", textAlign: "center", lineHeight: 12 },

  // Recent Surveys
  surveyListCard: { borderRadius: RADIUS.lg, borderWidth: 1, overflow: "hidden", ...SHADOW_SM },
  surveyRow: { flexDirection: "row", alignItems: "center", paddingVertical: 14, paddingHorizontal: 16, gap: 12 },
  surveyIconBox: { width: 42, height: 42, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  surveyInfo: { flex: 1 },
  surveyTitle: { fontSize: 14, fontWeight: "700", marginBottom: 2 },
  surveyOrg: { fontSize: 12 },
  surveyRight: { alignItems: "flex-end", gap: 4 },
  surveyTime: { fontSize: 10 },
});

