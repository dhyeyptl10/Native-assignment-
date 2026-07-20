import React, { useEffect, useState, useCallback, FC } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ActivityIndicator,
  Alert,
} from "react-native";
import * as Location from "expo-location";
import * as Clipboard from "expo-clipboard";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import Header from "../components/Header";
import { useSurvey } from "../context/SurveyContext";
import { COLORS, SPACING, RADIUS, SHADOW_SM } from "../constants/theme";

type LocationStatus = "checking" | "denied" | "granted";

interface InfoRowProps {
  label: string;
  value: string;
}

const InfoRow: FC<InfoRowProps> = ({ label, value }) => {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
};

const LocationScreen: FC = () => {
  const router = useRouter();
  const { draft, updateDraft, pushClipboardHistory } = useSurvey();
  const [status, setStatus] = useState<LocationStatus>("checking");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchLocation = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { status: permStatus } = await Location.requestForegroundPermissionsAsync();
      if (permStatus !== "granted") {
        setStatus("denied");
        setLoading(false);
        return;
      }
      setStatus("granted");
      const pos = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });
      updateDraft({
        location: {
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
          accuracy: pos.coords.accuracy || 0,
        },
      });
    } catch (e) {
      setError("Could not fetch location. Make sure location services are enabled.");
    } finally {
      setLoading(false);
    }
  }, [updateDraft]);

  useEffect(() => {
    fetchLocation();
  }, [fetchLocation]);

  async function handleCopy(): Promise<void> {
    if (!draft.location) return;
    const text = `${draft.location.latitude.toFixed(6)}, ${draft.location.longitude.toFixed(6)}`;
    await Clipboard.setStringAsync(text);
    pushClipboardHistory(text);
    Alert.alert("Copied!", "Location coordinates copied to clipboard.");
  }

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bgLight }}>
      <Header title="Location" subtitle="Module 4 · Tag current site" />
      <View style={styles.content}>
        {status === "denied" ? (
          <View style={styles.centerBox}>
            <Ionicons
              name="location-outline"
              size={54}
              color={COLORS.danger}
            />
            <Text style={styles.permTitle}>Location access denied</Text>
            <Text style={styles.permSubtitle}>
              Enable location permission in settings to tag your survey site
              accurately.
            </Text>
            <Pressable style={styles.retryBtn} onPress={fetchLocation}>
              <Text style={styles.retryBtnText}>Try Again</Text>
            </Pressable>
          </View>
        ) : loading && !draft.location ? (
          <View style={styles.centerBox}>
            <ActivityIndicator size="large" color={COLORS.primary} />
            <Text style={styles.loadingText}>Fetching your location…</Text>
          </View>
        ) : (
          <>
            <View style={styles.mapPlaceholder}>
              <Ionicons name="location" size={40} color={COLORS.primary} />
              <Text style={styles.mapPlaceholderText}>
                Site location captured
              </Text>
            </View>

            {error && <Text style={styles.errorText}>{error}</Text>}

            <View style={styles.card}>
              <InfoRow
                label="Latitude"
                value={
                  draft.location
                    ? draft.location.latitude.toFixed(6)
                    : "—"
                }
              />
              <InfoRow
                label="Longitude"
                value={
                  draft.location
                    ? draft.location.longitude.toFixed(6)
                    : "—"
                }
              />
              <InfoRow
                label="Accuracy"
                value={
                  draft.location
                    ? `± ${Math.round(draft.location.accuracy)} m`
                    : "—"
                }
              />
            </View>

            <View style={styles.btnRow}>
              <Pressable
                style={styles.refreshBtn}
                onPress={fetchLocation}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color={COLORS.primary} size="small" />
                ) : (
                  <Ionicons name="refresh" size={18} color={COLORS.primary} />
                )}
                <Text style={styles.refreshBtnText}>Refresh</Text>
              </Pressable>
              <Pressable
                style={styles.copyBtn}
                onPress={handleCopy}
                disabled={!draft.location}
              >
                <Ionicons name="copy-outline" size={18} color="#fff" />
                <Text style={styles.copyBtnText}>Copy Location</Text>
              </Pressable>
            </View>

            <Pressable style={styles.doneBtn} onPress={() => router.back()}>
              <Text style={styles.doneBtnText}>Done</Text>
            </Pressable>
          </>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  content: { flex: 1, padding: SPACING.lg },
  centerBox: { flex: 1, alignItems: "center", justifyContent: "center", gap: 8 },
  permTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: COLORS.text,
    marginTop: 12,
  },
  permSubtitle: {
    fontSize: 13,
    color: COLORS.textMuted,
    textAlign: "center",
    lineHeight: 19,
    paddingHorizontal: 16,
  },
  loadingText: { color: COLORS.textMuted, marginTop: 8, fontSize: 13 },
  retryBtn: {
    marginTop: 16,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: RADIUS.sm,
  },
  retryBtnText: { color: "#fff", fontWeight: "700" },
  mapPlaceholder: {
    height: 160,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primarySoft,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
  mapPlaceholderText: {
    marginTop: 8,
    color: COLORS.primaryDark,
    fontWeight: "600",
    fontSize: 13,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: 18,
    marginBottom: 20,
    ...SHADOW_SM,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  infoLabel: { color: COLORS.textMuted, fontSize: 13 },
  infoValue: { color: COLORS.text, fontWeight: "700", fontSize: 14 },
  btnRow: { flexDirection: "row", gap: 10, marginBottom: 14 },
  refreshBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: COLORS.primarySoft,
    paddingVertical: 13,
    borderRadius: RADIUS.sm,
  },
  refreshBtnText: { color: COLORS.primary, fontWeight: "700", fontSize: 13 },
  copyBtn: {
    flex: 1.3,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: COLORS.primary,
    paddingVertical: 13,
    borderRadius: RADIUS.sm,
  },
  copyBtnText: { color: "#fff", fontWeight: "700", fontSize: 13 },
  doneBtn: { alignItems: "center", paddingVertical: 12 },
  doneBtnText: { color: COLORS.textMuted, fontWeight: "600" },
  errorText: {
    color: COLORS.danger,
    fontSize: 12,
    marginBottom: 12,
    textAlign: "center",
  },
});

export default LocationScreen;
