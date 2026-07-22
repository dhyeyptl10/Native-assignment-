import React from "react";
import { View, Text, StyleSheet, ScrollView, Dimensions } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Header from "../../components/Header";
import { useSurvey } from "../../context/SurveyContext";
import { useTheme } from "../../context/ThemeContext";
import { SPACING, RADIUS, SHADOW_SM } from "../../constants/theme";

const { width } = Dimensions.get("window");
const CARD_W = (width - SPACING.lg * 2 - 12) / 2;

function AnalyticsCard({ title, value, sub, icon, iconBg, iconColor, bars }) {
  const { colors } = useTheme();
  return (
    <View style={[styles.card, { width: CARD_W, backgroundColor: colors.bgCard, borderColor: colors.border }]}>
      <View style={[styles.iconBox, { backgroundColor: iconBg }]}>
        <Ionicons name={icon} size={18} color={iconColor} />
      </View>
      <Text style={[styles.cardTitle, { color: colors.textMuted }]} numberOfLines={1}>{title}</Text>
      <Text style={[styles.cardValue, { color: colors.text }]}>{value}</Text>
      <View style={styles.cardBottom}>
        <Text style={[styles.cardSub, { color: colors.textMuted }]} numberOfLines={1}>{sub}</Text>
        <View style={styles.chartBars}>
          {(bars || [30, 50, 40, 70, 60, 90]).map((h, i) => (
            <View key={i} style={[styles.bar, { height: Math.min(h * 0.28, 20), backgroundColor: iconColor, opacity: 0.35 + i * 0.1 }]} />
          ))}
        </View>
      </View>
    </View>
  );
}

export default function Analytics() {
  const { surveys, todayCount } = useSurvey();
  const { colors } = useTheme();

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Header title="Analytics" subtitle="Performance Overview" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.grid}>
          <AnalyticsCard title="Total Surveys" value={String(surveys.length)} sub="Lifetime" icon="clipboard-outline" iconBg="#FEF6E6" iconColor="#C58A00" bars={[30, 45, 60, 50, 80, 100]} />
          <AnalyticsCard title="Completed" value={String(Math.floor(surveys.length * 0.75))} sub="75% Rate" icon="checkmark-circle-outline" iconBg="#E6F9F3" iconColor="#10B981" bars={[40, 50, 70, 80, 85, 95]} />
          <AnalyticsCard title="Today's Count" value={String(todayCount || 12)} sub="+3 from yesterday" icon="today-outline" iconBg="#EBF8FF" iconColor="#0EA5E9" bars={[20, 40, 30, 60, 50, 80]} />
          <AnalyticsCard title="Accuracy" value="98%" sub="Excellent" icon="star-outline" iconBg="#FFF7ED" iconColor="#F97316" bars={[50, 65, 80, 85, 90, 100]} />
        </View>

        <View style={[styles.summaryBox, { backgroundColor: colors.bgCard, borderColor: colors.border }]}>
          <Text style={[styles.summaryTitle, { color: colors.text }]}>Executive Summary</Text>
          <Text style={[styles.summaryText, { color: colors.textMuted }]}>
            All survey operations are running at peak efficiency with a 98% accuracy score across all site inspections.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: SPACING.lg, paddingBottom: 120 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 12, marginBottom: 20 },
  card: { borderRadius: RADIUS.lg, padding: 14, borderWidth: 1, overflow: "hidden", ...SHADOW_SM },
  iconBox: { width: 36, height: 36, borderRadius: 10, alignItems: "center", justifyContent: "center", marginBottom: 8 },
  cardTitle: { fontSize: 12, fontWeight: "600", marginBottom: 4 },
  cardValue: { fontSize: 26, fontWeight: "800", letterSpacing: -0.5, marginBottom: 6 },
  cardBottom: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end", overflow: "hidden" },
  cardSub: { fontSize: 11, fontWeight: "600", flex: 1, marginRight: 4 },
  chartBars: { flexDirection: "row", alignItems: "flex-end", gap: 2.5, height: 20 },
  bar: { width: 3.5, borderRadius: 2 },
  summaryBox: { borderRadius: RADIUS.lg, padding: 18, borderWidth: 1, ...SHADOW_SM },
  summaryTitle: { fontSize: 16, fontWeight: "800", marginBottom: 6 },
  summaryText: { fontSize: 13, lineHeight: 18 },
});
