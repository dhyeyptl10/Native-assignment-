import React from "react";
import { View, Text, StyleSheet, Pressable, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, DrawerActions } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { useTheme } from "../context/ThemeContext";
import { useSurvey } from "../context/SurveyContext";
import { SPACING, RADIUS } from "../constants/theme";

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good Morning";
  if (h < 17) return "Good Afternoon";
  return "Good Evening";
}
function getEmoji() {
  const h = new Date().getHours();
  if (h < 12) return "👋";
  if (h < 17) return "☀️";
  return "🌙";
}
function formatDate() {
  return new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

export default function Header({ title, subtitle, showMenu = true, right }) {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { student } = useSurvey();

  return (
    <View style={[styles.wrap, { paddingTop: Math.max(insets.top, 12), backgroundColor: colors.bg }]}>
      {/* Top Dynamic Island Status Indicator */}
      <View style={styles.islandRow}>
        <View style={styles.islandPill}>
          <Ionicons name="wifi" size={13} color="#333" />
          <Text style={styles.islandText}>1 Device</Text>
        </View>
      </View>

      {/* Top Action Row */}
      <View style={styles.topRow}>
        {showMenu ? (
          <Pressable
            onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
            style={[styles.menuBtn, { backgroundColor: colors.bgCard, borderColor: colors.border }]}
            hitSlop={10}
          >
            <Ionicons name="menu" size={20} color={colors.text} />
          </Pressable>
        ) : <View style={{ width: 40 }} />}

        <View style={[styles.dateChip, { backgroundColor: colors.bgCard, borderColor: colors.border }]}>
          <Ionicons name="calendar-outline" size={14} color={colors.text} />
          <Text style={[styles.dateText, { color: colors.text }]}>{formatDate()}</Text>
        </View>

        <View style={styles.topRight}>
          <Pressable style={[styles.iconBtn, { backgroundColor: colors.bgCard, borderColor: colors.border }]}>
            <Ionicons name="notifications-outline" size={20} color={colors.text} />
            <View style={styles.notifDot} />
          </Pressable>

          <Pressable onPress={() => navigation.navigate("profile")} style={styles.avatarWrap}>
            {student?.avatarUrl ? (
              <Image source={{ uri: student.avatarUrl }} style={styles.avatarImage} />
            ) : (
              <LinearGradient colors={["#D4960B", "#C58A00"]} style={styles.avatarFallback}>
                <Text style={styles.avatarText}>{student?.name ? student.name.charAt(0) : "D"}</Text>
              </LinearGradient>
            )}
          </Pressable>
        </View>
      </View>

      {/* User Greeting Section */}
      <View style={styles.greetingBox}>
        <Text style={[styles.greeting, { color: colors.textMuted }]}>{getGreeting()} {getEmoji()}</Text>
        <Text style={[styles.name, { color: colors.text }]}>{title || student?.name || "Dhyey Patel"}</Text>
        <Text style={[styles.subtitle, { color: colors.textSubtitle || colors.primary }]}>{subtitle || "Field Survey Executive"}</Text>
        {right ? <View style={{ marginTop: 8 }}>{right}</View> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingHorizontal: SPACING.lg, paddingBottom: 12 },
  islandRow: { alignItems: "center", marginBottom: 12 },
  islandPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#F2EBE0",
    paddingVertical: 4,
    paddingHorizontal: 14,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    borderColor: "#E5DEC9",
  },
  islandText: { fontSize: 11, fontWeight: "600", color: "#333" },
  topRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 16 },
  menuBtn: { width: 42, height: 42, borderRadius: 12, borderWidth: 1, alignItems: "center", justifyContent: "center" },
  dateChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderWidth: 1,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: RADIUS.full,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  dateText: { fontSize: 13, fontWeight: "600" },
  topRight: { flexDirection: "row", alignItems: "center", gap: 10 },
  iconBtn: { width: 42, height: 42, borderRadius: 21, borderWidth: 1, alignItems: "center", justifyContent: "center" },
  notifDot: { position: "absolute", top: 9, right: 11, width: 8, height: 8, borderRadius: 4, backgroundColor: "#D48B00" },
  avatarWrap: { width: 42, height: 42, borderRadius: 21, overflow: "hidden", borderWidth: 1.5, borderColor: "#C58A00" },
  avatarImage: { width: "100%", height: "100%", borderRadius: 21 },
  avatarFallback: { width: "100%", height: "100%", alignItems: "center", justifyContent: "center" },
  avatarText: { color: "#fff", fontSize: 17, fontWeight: "800" },
  greetingBox: { marginTop: 2 },
  greeting: { fontSize: 15, fontWeight: "500" },
  name: { fontSize: 30, fontWeight: "800", letterSpacing: -0.6, marginTop: 4, color: "#1A1817" },
  subtitle: { fontSize: 16, fontWeight: "700", marginTop: 2, color: "#B57D0D" },
});

