import "react-native-gesture-handler";
import React, { useCallback } from "react";
import { Drawer } from "expo-router/drawer";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import {
  View, Text, StyleSheet, Pressable, Switch, ScrollView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SurveyProvider } from "../context/SurveyContext";
import { ThemeProvider, useTheme } from "../context/ThemeContext";
import { RADIUS, SPACING } from "../constants/theme";

/* ── Logo ─────────────────────────────────────────────── */
function Logo() {
  const { colors } = useTheme();
  return (
    <View style={styles.logoWrap}>
      <LinearGradient
        colors={["#7C3AED", "#4C1D95"]}
        style={styles.logoIcon}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Ionicons name="location" size={18} color="#fff" />
      </LinearGradient>
      <View>
        <Text style={[styles.logoTitle, { color: colors.text }]}>Field</Text>
        <Text style={[styles.logoTitle, { color: colors.text }]}>Survey</Text>
      </View>
    </View>
  );
}

/* ── Nav Item ──────────────────────────────────────────── */
function NavItem({ icon, label, focused, badge, onPress }) {
  const { colors } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.navItem,
        focused && { backgroundColor: colors.primarySoft, borderRadius: RADIUS.md },
      ]}
    >
      <LinearGradient
        colors={focused ? ["#7C3AED", "#4C1D95"] : ["transparent", "transparent"]}
        style={styles.navIconBox}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Ionicons name={icon} size={19} color={focused ? "#fff" : colors.textMuted} />
      </LinearGradient>
      <Text style={[styles.navLabel, { color: focused ? colors.text : colors.textMuted }]}>
        {label}
      </Text>
      {badge ? (
        <View style={[styles.badge, { backgroundColor: colors.primary }]}>
          <Text style={styles.badgeText}>{badge}</Text>
        </View>
      ) : null}
    </Pressable>
  );
}

/* ── Drawer Content ────────────────────────────────────── */
function DrawerContent(props) {
  const { colors, isDark, toggleTheme } = useTheme();
  const routes = props.state.routes;
  const activeIdx = props.state.index;

  const navItems = [
    { route: "(tabs)",    icon: "home-outline",          label: "Dashboard" },
    { route: "camera",    icon: "document-text-outline", label: "Surveys" },
    { route: "location",  icon: "map-outline",           label: "Map" },
    { route: "clipboard", icon: "bar-chart-outline",     label: "Analytics" },
    { route: "contacts",  icon: "chatbubbles-outline",   label: "Messages", badge: 2 },
    { route: "settings",  icon: "people-outline",        label: "Team" },
  ];

  return (
    /* ✅ Key trick: use `isDark` as a key so the entire drawer re-mounts
       when the theme switches — guaranteeing all inline styles refresh */
    <View key={isDark ? "dark" : "light"} style={[styles.drawer, { backgroundColor: colors.bg }]}>
      <ScrollView contentContainerStyle={{ paddingBottom: 20 }} showsVerticalScrollIndicator={false}>
        {/* Branding */}
        <View style={[styles.drawerTop, { borderBottomColor: colors.border }]}>
          <Logo />
        </View>

        {/* Nav Items */}
        <View style={styles.navSection}>
          {navItems.map((item) => {
            const routeIdx = routes.findIndex((r) => r.name === item.route);
            const focused = routeIdx !== -1 && activeIdx === routeIdx;
            return (
              <NavItem
                key={item.route}
                icon={item.icon}
                label={item.label}
                focused={focused}
                badge={item.badge}
                onPress={() => props.navigation.navigate(item.route)}
              />
            );
          })}
        </View>

        {/* Divider */}
        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        {/* Settings */}
        <View style={{ paddingHorizontal: SPACING.sm }}>
          <NavItem
            icon="settings-outline"
            label="Settings"
            focused={false}
            onPress={() => props.navigation.navigate("settings")}
          />
        </View>
      </ScrollView>

      {/* ── Dark / Light Toggle ── */}
      <View style={[styles.drawerBottom, { borderTopColor: colors.border }]}>
        <Pressable onPress={toggleTheme} style={styles.darkModeRow}>
          <Ionicons
            name={isDark ? "moon" : "sunny"}
            size={18}
            color={isDark ? "#8B5CF6" : "#F59E0B"}
          />
          <Text style={[styles.darkModeLabel, { color: colors.textMuted }]}>
            {isDark ? "Dark Mode" : "Light Mode"}
          </Text>
          <Switch
            value={isDark}
            onValueChange={toggleTheme}
            trackColor={{ false: "#CBD5E1", true: "#7C3AED" }}
            thumbColor={isDark ? "#C4B5FD" : "#FFFFFF"}
            style={{ marginLeft: "auto" }}
          />
        </Pressable>
      </View>
    </View>
  );
}

/* ── Root Inner ────────────────────────────────────────── */
function DrawerLayoutInner() {
  const { isDark } = useTheme();

  /* ✅ Pass drawerContent as a stable callback so the Drawer
     always calls it fresh — it won't cache the old colors */
  const renderDrawer = useCallback(
    (props) => <DrawerContent {...props} />,
    []
  );

  return (
    <>
      <StatusBar style={isDark ? "light" : "dark"} />
      <Drawer
        screenOptions={{
          headerShown: false,
          /* ✅ Don't put colors here — React Navigation caches this object.
             The bg color is now handled inside DrawerContent itself. */
          drawerStyle: { width: 260 },
        }}
        drawerContent={renderDrawer}
      >
        <Drawer.Screen name="(tabs)"    options={{ title: "Dashboard" }} />
        <Drawer.Screen name="camera"    options={{ title: "Camera" }} />
        <Drawer.Screen name="contacts"  options={{ title: "Contacts" }} />
        <Drawer.Screen name="location"  options={{ title: "Location" }} />
        <Drawer.Screen name="clipboard" options={{ title: "Clipboard" }} />
        <Drawer.Screen name="settings"  options={{ title: "Settings" }} />
        <Drawer.Screen
          name="preview"
          options={{ title: "Preview", drawerItemStyle: { display: "none" } }}
        />
      </Drawer>
    </>
  );
}

/* ── Root Layout ───────────────────────────────────────── */
export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <SurveyProvider>
          <DrawerLayoutInner />
        </SurveyProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

/* ── Styles ────────────────────────────────────────────── */
const styles = StyleSheet.create({
  drawer: { flex: 1 },
  drawerTop: {
    paddingTop: 56,
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.lg,
    borderBottomWidth: 1,
  },
  logoWrap: { flexDirection: "row", alignItems: "center", gap: 12 },
  logoIcon: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.sm,
    alignItems: "center",
    justifyContent: "center",
  },
  logoTitle: { fontSize: 16, fontWeight: "800", lineHeight: 20 },
  navSection: { paddingTop: SPACING.md, paddingHorizontal: SPACING.sm },
  navItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 11,
    paddingHorizontal: 12,
    marginBottom: 2,
  },
  navIconBox: {
    width: 34,
    height: 34,
    borderRadius: RADIUS.xs,
    alignItems: "center",
    justifyContent: "center",
  },
  navLabel: { fontSize: 14, fontWeight: "600", flex: 1 },
  badge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 5,
  },
  badgeText: { color: "#fff", fontSize: 10, fontWeight: "700" },
  divider: { height: 1, marginVertical: SPACING.sm, marginHorizontal: SPACING.md },
  drawerBottom: { borderTopWidth: 1, padding: SPACING.lg },
  darkModeRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  darkModeLabel: { fontSize: 14, fontWeight: "600" },
});
