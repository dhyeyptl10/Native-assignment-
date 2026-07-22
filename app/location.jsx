import React, { useEffect, useState, useCallback } from "react";
import { View, Text, StyleSheet, Pressable, ActivityIndicator, Alert } from "react-native";
import * as Location from "expo-location";
import * as Clipboard from "expo-clipboard";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import MapViewComponent from "../components/MapViewComponent";
import Header from "../components/Header";
import { useSurvey } from "../context/SurveyContext";
import { useTheme } from "../context/ThemeContext";
import { SPACING, RADIUS, SHADOW_SM } from "../constants/theme";

function InfoRow({ label, value }) {
  const { colors } = useTheme();
  return (
    <View style={[styles.infoRow, { borderBottomColor: colors.border }]}>
      <Text style={[styles.infoLabel, { color: colors.textMuted }]}>{label}</Text>
      <Text style={[styles.infoValue, { color: colors.text }]}>{value}</Text>
    </View>
  );
}

export default function LocationScreen() {
  const router = useRouter();
  const { draft, updateDraft, pushClipboardHistory } = useSurvey();
  const { colors } = useTheme();
  const [status, setStatus] = useState("checking");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchLocation = useCallback(async () => {
    setLoading(true); setError(null);
    try {
      const { status: permStatus } = await Location.requestForegroundPermissionsAsync();
      if (permStatus !== "granted") { setStatus("denied"); setLoading(false); return; }
      setStatus("granted");
      const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
      updateDraft({ location: { latitude: pos.coords.latitude, longitude: pos.coords.longitude, accuracy: pos.coords.accuracy || 0 } });
    } catch (e) { setError("Could not fetch location. Make sure location services are enabled."); }
    finally { setLoading(false); }
  }, [updateDraft]);

  useEffect(() => { fetchLocation(); }, [fetchLocation]);

  async function handleCopy() {
    if (!draft.location) return;
    const text = `${draft.location.latitude.toFixed(6)}, ${draft.location.longitude.toFixed(6)}`;
    await Clipboard.setStringAsync(text);
    pushClipboardHistory(text);
    Alert.alert("Copied!", "Location coordinates copied to clipboard.");
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Header title="Location" subtitle="Tag current site" />
      <View style={styles.content}>
        {status === "denied" ? (
          <View style={styles.centerBox}>
            <Ionicons name="location-outline" size={54} color="#EF4444" />
            <Text style={[styles.permTitle, { color: colors.text }]}>Location access denied</Text>
            <Text style={[styles.permSubtitle, { color: colors.textMuted }]}>Enable location permission in settings to tag your survey site accurately.</Text>
            <Pressable style={[styles.retryBtn, { backgroundColor: colors.primary }]} onPress={fetchLocation}><Text style={styles.retryBtnText}>Try Again</Text></Pressable>
          </View>
        ) : loading && !draft.location ? (
          <View style={styles.centerBox}>
            <ActivityIndicator size="large" color={colors.primary} />
            <Text style={[styles.loadingText, { color: colors.textMuted }]}>Fetching your location…</Text>
          </View>
        ) : (
          <>
            {draft.location
              ? <MapViewComponent latitude={draft.location.latitude} longitude={draft.location.longitude} />
              : <View style={[styles.mapPlaceholder, { backgroundColor: colors.primarySoft }]}>
                  <Ionicons name="location" size={40} color={colors.primary} />
                  <Text style={[styles.mapPlaceholderText, { color: colors.primaryDark }]}>Site location captured</Text>
                </View>
            }
            {error && <Text style={styles.errorText}>{error}</Text>}
            <View style={[styles.card, { backgroundColor: colors.bgCard }]}>
              <InfoRow label="Latitude" value={draft.location ? draft.location.latitude.toFixed(6) : "—"} />
              <InfoRow label="Longitude" value={draft.location ? draft.location.longitude.toFixed(6) : "—"} />
              <InfoRow label="Accuracy" value={draft.location ? `± ${Math.round(draft.location.accuracy)} m` : "—"} />
            </View>
            <View style={styles.btnRow}>
              <Pressable style={[styles.refreshBtn, { backgroundColor: colors.primarySoft }]} onPress={fetchLocation} disabled={loading}>
                {loading ? <ActivityIndicator color={colors.primary} size="small" /> : <Ionicons name="refresh" size={18} color={colors.primary} />}
                <Text style={[styles.refreshBtnText, { color: colors.primary }]}>Refresh</Text>
              </Pressable>
              <Pressable style={[styles.copyBtn, { backgroundColor: colors.primary }]} onPress={handleCopy} disabled={!draft.location}>
                <Ionicons name="copy-outline" size={18} color="#fff" />
                <Text style={styles.copyBtnText}>Copy Location</Text>
              </Pressable>
            </View>
            <Pressable style={styles.doneBtn} onPress={() => router.back()}>
              <Text style={[styles.doneBtnText, { color: colors.textMuted }]}>Done</Text>
            </Pressable>
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { flex: 1, padding: SPACING.lg },
  centerBox: { flex: 1, alignItems: "center", justifyContent: "center", gap: 8 },
  permTitle: { fontSize: 17, fontWeight: "700", marginTop: 12 },
  permSubtitle: { fontSize: 13, textAlign: "center", lineHeight: 19, paddingHorizontal: 16 },
  loadingText: { marginTop: 8, fontSize: 13 },
  retryBtn: { marginTop: 16, paddingHorizontal: 24, paddingVertical: 12, borderRadius: RADIUS.sm },
  retryBtnText: { color: "#fff", fontWeight: "700" },
  mapPlaceholder: { height: 160, borderRadius: RADIUS.md, alignItems: "center", justifyContent: "center", marginBottom: 20 },
  mapPlaceholderText: { marginTop: 8, fontWeight: "600", fontSize: 13 },
  card: { borderRadius: RADIUS.md, padding: 18, marginBottom: 20, ...SHADOW_SM },
  infoRow: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 10, borderBottomWidth: 1 },
  infoLabel: { fontSize: 13 },
  infoValue: { fontWeight: "700", fontSize: 14 },
  btnRow: { flexDirection: "row", gap: 10, marginBottom: 14 },
  refreshBtn: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, paddingVertical: 13, borderRadius: RADIUS.sm },
  refreshBtnText: { fontWeight: "700", fontSize: 13 },
  copyBtn: { flex: 1.3, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, paddingVertical: 13, borderRadius: RADIUS.sm },
  copyBtnText: { color: "#fff", fontWeight: "700", fontSize: 13 },
  doneBtn: { alignItems: "center", paddingVertical: 12 },
  doneBtnText: { fontWeight: "600" },
  errorText: { color: "#EF4444", fontSize: 12, marginBottom: 12, textAlign: "center" },
});
