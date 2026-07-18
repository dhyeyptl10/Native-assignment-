import "react-native-gesture-handler";
import React, { FC } from "react";
import { Drawer } from "expo-router/drawer";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { View, Text, StyleSheet, Pressable, ViewStyle, TextStyle } from "react-native";
import { DrawerContentScrollViewProps } from "@react-navigation/drawer";
import { SurveyProvider, useSurvey } from "../context/SurveyContext";
import { COLORS } from "../constants/theme";

const CustomDrawerHeader: FC = () => {
  const { student } = useSurvey();
  return (
    <View style={styles.drawerHeader}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{student.name.charAt(0)}</Text>
      </View>
      <Text style={styles.name}>{student.name}</Text>
      <Text style={styles.course}>{student.course}</Text>
    </View>
  );
};

interface DrawerRowProps {
  icon: string;
  label: string;
  focused: boolean;
  onPress: () => void;
}

const DrawerRow: FC<DrawerRowProps> = ({ icon, label, focused, onPress }) => {
  return (
    <Pressable
      style={[styles.row, focused && { backgroundColor: COLORS.primarySoft }]}
      onPress={onPress}
    >
      <Ionicons
        name={icon as any}
        size={20}
        color={focused ? COLORS.primary : COLORS.textMuted}
      />
      <Text
        style={[styles.rowLabel, { color: focused ? COLORS.primary : COLORS.textMuted }]}
      >
        {label}
      </Text>
    </Pressable>
  );
};

const DrawerLayoutInner: FC = () => {
  return (
    <Drawer
      screenOptions={{
        headerShown: false,
        drawerActiveTintColor: COLORS.primary,
        drawerActiveBackgroundColor: COLORS.primarySoft,
        drawerInactiveTintColor: COLORS.textMuted,
        drawerLabelStyle: { fontSize: 15, fontWeight: "600", marginLeft: -8 },
        drawerStyle: { width: 280 },
      }}
      drawerContent={(props: DrawerContentScrollViewProps) => (
        <SafeAreaProvider>
          <View style={{ flex: 1, backgroundColor: COLORS.surface }}>
            <CustomDrawerHeader />
            <View style={{ flex: 1, paddingTop: 8 }}>
              {props.state.routes.map((route, i) => {
                const focused = props.state.index === i;
                const icons: Record<string, string> = {
                  "(tabs)": "grid-outline",
                  camera: "camera-outline",
                  contacts: "people-outline",
                  location: "location-outline",
                  clipboard: "clipboard-outline",
                  settings: "settings-outline",
                };
                const labels: Record<string, string> = {
                  "(tabs)": "Dashboard",
                  camera: "Camera",
                  contacts: "Contacts",
                  location: "Location",
                  clipboard: "Clipboard",
                  settings: "Settings",
                };
                if (!labels[route.name]) return null;
                return (
                  <DrawerRow
                    key={route.key}
                    icon={icons[route.name]}
                    label={labels[route.name]}
                    focused={focused}
                    onPress={() => props.navigation.navigate(route.name)}
                  />
                );
              })}
            </View>
            <View style={styles.drawerFooter}>
              <Text style={styles.footerText}>Smart Field Survey v1.0</Text>
            </View>
          </View>
        </SafeAreaProvider>
      )}
    >
      <Drawer.Screen name="(tabs)" options={{ title: "Dashboard" }} />
      <Drawer.Screen name="camera" options={{ title: "Camera" }} />
      <Drawer.Screen name="contacts" options={{ title: "Contacts" }} />
      <Drawer.Screen name="location" options={{ title: "Location" }} />
      <Drawer.Screen name="clipboard" options={{ title: "Clipboard" }} />
      <Drawer.Screen name="settings" options={{ title: "Settings" }} />
      <Drawer.Screen
        name="preview"
        options={{ title: "Preview", drawerItemStyle: { display: "none" } }}
      />
    </Drawer>
  );
};

const RootLayout: FC = () => {
  return (
    <SafeAreaProvider>
      <SurveyProvider>
        <StatusBar style="light" />
        <DrawerLayoutInner />
      </SurveyProvider>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  drawerHeader: {
    backgroundColor: COLORS.bg,
    paddingTop: 60,
    paddingBottom: 24,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 0,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  avatarText: { color: "#fff", fontSize: 22, fontWeight: "700" },
  name: { color: "#fff", fontSize: 16, fontWeight: "700" },
  course: { color: "rgba(255,255,255,0.6)", fontSize: 12, marginTop: 2 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingVertical: 13,
    paddingHorizontal: 20,
    marginHorizontal: 10,
    borderRadius: 12,
    marginBottom: 2,
  } as ViewStyle,
  rowLabel: { fontSize: 15, fontWeight: "600" } as TextStyle,
  drawerFooter: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  footerText: { fontSize: 12, color: COLORS.textLight, textAlign: "center" },
});

export default RootLayout;
